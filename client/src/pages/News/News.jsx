import SectionHeading from '../../components/common/SectionHeading';
import NewsCard from '../../components/news/NewsCard';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import useFetch from '../../hooks/useFetch';
import { getNews } from '../../api/news';
import styles from './News.module.css';

function News() {
  const { data: newsPosts, loading, error } = useFetch(getNews, []);

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="News" title="Updates from Ash Academy" />
        {loading && <Loader />}
        {error && <EmptyState title="Couldn't load news" description="Please try again shortly." />}
        {newsPosts && newsPosts.length === 0 && <EmptyState title="No news posts yet" />}
        {newsPosts && newsPosts.length > 0 && (
          <div className={styles.grid}>
            {newsPosts.map((post) => (
              <NewsCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default News;
