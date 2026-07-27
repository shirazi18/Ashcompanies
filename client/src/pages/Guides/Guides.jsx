import SectionHeading from '../../components/common/SectionHeading';
import GuideGrid from '../../components/guides/GuideGrid';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import useFetch from '../../hooks/useFetch';
import { getGuides } from '../../api/guides';
import styles from './Guides.module.css';

function Guides() {
  const { data: guides, loading, error } = useFetch(getGuides, []);

  return (
    <section className="section">
      <div className={`container ${styles.header}`}>
        <SectionHeading
          eyebrow="PDF Guides"
          title="Downloadable guides & workbooks"
          description="Practical PDF resources — preview a free sample, then get the full version on the platform of your choice."
        />
      </div>
      <div className="container">
        {loading && <Loader />}
        {error && <EmptyState title="Couldn't load guides" description="Please try again shortly." />}
        {guides && <GuideGrid guides={guides} />}
      </div>
    </section>
  );
}

export default Guides;
