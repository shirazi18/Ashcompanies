import { useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import useFetch from '../../hooks/useFetch';
import { getNewsBySlug } from '../../api/news';
import { formatDate } from '../../utils/formatDate';
import styles from './NewsDetails.module.css';

function NewsDetails() {
  const { slug } = useParams();
  const fetcher = useCallback(() => getNewsBySlug(slug), [slug]);
  const { data: post, loading, error } = useFetch(fetcher, [slug]);

  if (loading) {
    return (
      <section className="section container">
        <Loader />
      </section>
    );
  }

  if (error || !post) {
    return (
      <section className="section container">
        <EmptyState title="Article not found" description="This news post may have been removed." />
        <div className={styles.backLinkWrap}>
          <Link to="/news" className={styles.backLink}>
            ← Back to News
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="section">
      <div className={`container ${styles.wrap}`}>
        <Link to="/news" className={styles.backLink}>
          ← Back to News
        </Link>
        <span className={styles.date}>{formatDate(post.publishedAt)}</span>
        <h1 className={styles.title}>{post.title}</h1>
        <img src={post.coverImage.url} alt={post.title} className={styles.coverImage} />
        <p className={styles.content}>{post.content}</p>
      </div>
    </article>
  );
}

export default NewsDetails;
