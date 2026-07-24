import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import AdminPageHeader from '../../components/AdminPageHeader';
import AdminTable from '../../components/AdminTable';
import tableStyles from '../../components/AdminTable.module.css';
import { getAllCoursesAdmin, deleteCourse, toggleCourseFeatured } from '../../../api/courses';

function CoursesAdmin() {
  const { data: courses, loading, refetch } = useFetch(getAllCoursesAdmin, []);

  async function handleDelete(row) {
    await deleteCourse(row._id);
    refetch();
  }

  async function handleToggleFeatured(row) {
    await toggleCourseFeatured(row._id);
    refetch();
  }

  const columns = [
    {
      key: 'coverImage',
      label: '',
      render: (row) => <img src={row.coverImage.url} alt="" className={tableStyles.thumb} />,
    },
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category' },
    { key: 'level', label: 'Level' },
    { key: 'price', label: 'Price', render: (row) => `$${row.price}` },
    {
      key: 'isFeatured',
      label: 'Featured',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleToggleFeatured(row)}
          className={`${tableStyles.featuredBtn} ${row.isFeatured ? tableStyles.featuredBtnActive : ''}`}
        >
          {row.isFeatured ? '★ Featured' : '☆ Not Featured'}
        </button>
      ),
    },
  ];

  if (loading) return <Loader />;

  return (
    <div>
      <AdminPageHeader title="Video Courses" addTo="/admin/courses/new" />
      <AdminTable
        columns={columns}
        rows={courses || []}
        editPath={(row) => `/admin/courses/${row._id}/edit`}
        onDelete={handleDelete}
        emptyTitle="No courses yet"
      />
    </div>
  );
}

export default CoursesAdmin;
