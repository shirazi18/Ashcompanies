import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { sendChatMessage } from '../../api/chat';
import styles from './ChatWidget.module.css';

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm the Ash Academy support assistant. Ask me about our courses, guides, or how purchasing works.",
};

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  async function handleSend(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setSending(true);
    setError('');

    try {
      const { reply } = await sendChatMessage(nextMessages);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setError(err.response?.data?.message || "Sorry, I couldn't respond right now.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={styles.wrap}>
      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <span className={styles.headerTitle}>Ash Academy Support</span>
            <button type="button" className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close chat">
              ✕
            </button>
          </div>

          <div ref={listRef} className={styles.messages}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.bubble} ${message.role === 'user' ? styles.bubbleUser : styles.bubbleAssistant}`}
              >
                {message.content}
              </div>
            ))}
            {sending && <div className={`${styles.bubble} ${styles.bubbleAssistant}`}>…</div>}
            {error && <div className={styles.error}>{error}</div>}
          </div>

          <div className={styles.footer}>
            <Link to="/contact" className={styles.contactLink} onClick={() => setIsOpen(false)}>
              Talk to a human — Contact Support →
            </Link>
            <form className={styles.form} onSubmit={handleSend}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className={styles.input}
                disabled={sending}
              />
              <button type="submit" className={styles.sendBtn} disabled={sending || !input.trim()}>
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        className={styles.toggleBtn}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close support chat' : 'Open support chat'}
      >
        {isOpen ? '✕' : (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default ChatWidget;