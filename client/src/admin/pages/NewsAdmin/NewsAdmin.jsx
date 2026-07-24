import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import AdminPageHeader from '../../components/AdminPageHeader';
import AdminTable from '../../components/AdminTable';
import tableStyles from '../../components/AdminTable.module.css';
import { getAllNewsAdmin, deleteNews } from '../../../api/news';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  {
    key: 'coverImage',
    label: '',
    render: (row) => <img src={row.coverImage.url} alt="" className={tableStyles.thumb} />,
  },
  { key: 'title', label: 'Title' },
  { key: 'publishedAt', label: 'Published', render: (row) => formatDate(row.publishedAt) },
  { key: 'isPublished', label: 'Status', render: (row) => (row.isPublished ? 'Published' : 'Draft') },
];

function NewsAdmin() {
  const { data: news, loading, refetch } = useFetch(getAllNewsAdmin, []);

  async function handleDelete(row) {
    await deleteNews(row._id);
    refetch();
  }

  if (loading) return <Loader />;

  return (
    <div>
      <AdminPageHeader title="News Posts" addTo="/admin/news/new" />
      <AdminTable
        columns={columns}
        rows={news || []}
        editPath={(row) => `/admin/news/${row._id}/edit`}
        onDelete={handleDelete}
        emptyTitle="No news posts yet"
      />
    </div>
  );
}

export default NewsAdmin;
