import { useState } from 'react';
import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import EmptyState from '../../../components/common/EmptyState';
import { getContactMessages, markMessageAsRead, deleteContactMessage } from '../../../api/contact';
import { formatDate } from '../../../utils/formatDate';
import styles from './Messages.module.css';

function Messages() {
  const { data: messages, loading, error, refetch } = useFetch(getContactMessages, []);
  const [activeId, setActiveId] = useState(null);

  async function handleOpen(message) {
    setActiveId(message._id);
    if (!message.isRead) {
      await markMessageAsRead(message._id);
      refetch();
    }
  }

  async function handleDelete(id, event) {
    event.stopPropagation();
    if (!window.confirm('Delete this message? This cannot be undone.')) return;
    await deleteContactMessage(id);
    if (activeId === id) setActiveId(null);
    refetch();
  }

  if (loading) return <Loader />;
  if (error) return <EmptyState title="Couldn't load messages" description="Check that the API server is running." />;
  if (messages.length === 0) return <EmptyState title="No messages yet" description="Submissions from the contact form will appear here." />;

  const active = messages.find((m) => m._id === activeId);

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Contact Messages</h1>
      <div className={styles.layout}>
        <ul className={styles.list}>
          {messages.map((message) => (
            <li
              key={message._id}
              className={`${styles.row} ${message._id === activeId ? styles.rowActive : ''} ${!message.isRead ? styles.rowUnread : ''}`}
              onClick={() => handleOpen(message)}
            >
              <div>
                <span className={styles.sender}>{message.fullName}</span>
                <span className={styles.subject}>{message.subject}</span>
              </div>
              <div className={styles.rowMeta}>
                <span className={styles.date}>{formatDate(message.createdAt)}</span>
                <button type="button" className={styles.deleteBtn} onClick={(e) => handleDelete(message._id, e)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.detail}>
          {!active && <EmptyState title="Select a message" description="Choose a message from the list to read it." />}
          {active && (
            <>
              <h2 className={styles.detailSubject}>{active.subject}</h2>
              <p className={styles.detailMeta}>
                {active.fullName} · {active.email}
                {active.phone ? ` · ${active.phone}` : ''}
              </p>
              <p className={styles.detailBody}>{active.message}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Messages;
