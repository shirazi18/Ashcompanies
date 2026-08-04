import { useMemo, useState } from 'react';
import SectionHeading from '../../components/common/SectionHeading';
import GuideGrid from '../../components/guides/GuideGrid';
import GuideFilterBar from '../../components/guides/GuideFilterBar';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import useFetch from '../../hooks/useFetch';
import { getGuides } from '../../api/guides';
import styles from './Guides.module.css';

function Guides() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLanguage, setActiveLanguage] = useState('All');
  const [search, setSearch] = useState('');
  const { data: guides, loading, error } = useFetch(getGuides, []);

  const categories = useMemo(
    () => [...new Set((guides || []).map((g) => g.category).filter(Boolean))],
    [guides]
  );
  const languages = useMemo(
    () => [...new Set((guides || []).map((g) => g.language).filter(Boolean))],
    [guides]
  );

  const filteredGuides = (guides || []).filter((guide) => {
    const categoryMatch = activeCategory === 'All' || guide.category === activeCategory;
    const languageMatch = activeLanguage === 'All' || guide.language === activeLanguage;
    const query = search.trim().toLowerCase();
    const searchMatch =
      !query || guide.title.toLowerCase().includes(query) || guide.fullDescription.toLowerCase().includes(query);
    return categoryMatch && languageMatch && searchMatch;
  });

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
        {guides && (
          <>
            <div className={styles.controls}>
              <input
                type="text"
                placeholder="Search guides…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              <GuideFilterBar
                categories={categories}
                languages={languages}
                activeCategory={activeCategory}
                activeLanguage={activeLanguage}
                onCategoryChange={setActiveCategory}
                onLanguageChange={setActiveLanguage}
              />
            </div>
            <GuideGrid guides={filteredGuides} />
          </>
        )}
      </div>
    </section>
  );
}

export default Guides;
