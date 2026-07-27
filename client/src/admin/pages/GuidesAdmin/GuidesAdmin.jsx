import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import AdminPageHeader from '../../components/AdminPageHeader';
import AdminTable from '../../components/AdminTable';
import tableStyles from '../../components/AdminTable.module.css';
import { getAllGuidesAdmin, deleteGuide } from '../../../api/guides';

const columns = [
  {
    key: 'coverImage',
    label: '',
    render: (row) => <img src={row.coverImage.url} alt="" className={tableStyles.thumb} />,
  },
  { key: 'title', label: 'Title' },
  { key: 'salesPlatform', label: 'Platform' },
  { key: 'price', label: 'Price', render: (row) => `$${row.price}` },
  { key: 'isPublished', label: 'Status', render: (row) => (row.isPublished ? 'Published' : 'Draft') },
];

function GuidesAdmin() {
  const { data: guides, loading, refetch } = useFetch(getAllGuidesAdmin, []);

  async function handleDelete(row) {
    await deleteGuide(row._id);
    refetch();
  }

  if (loading) return <Loader />;

  return (
    <div>
      <AdminPageHeader title="PDF Guides" addTo="/admin/guides/new" />
      <AdminTable
        columns={columns}
        rows={guides || []}
        editPath={(row) => `/admin/guides/${row._id}/edit`}
        onDelete={handleDelete}
        emptyTitle="No guides yet"
      />
    </div>
  );
}

export default GuidesAdmin;
