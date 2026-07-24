import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import AdminPageHeader from '../../components/AdminPageHeader';
import AdminTable from '../../components/AdminTable';
import tableStyles from '../../components/AdminTable.module.css';
import { getAllEventsAdmin, deleteEvent } from '../../../api/events';
import { formatDate } from '../../../utils/formatDate';

const columns = [
  {
    key: 'coverImage',
    label: '',
    render: (row) => <img src={row.coverImage.url} alt="" className={tableStyles.thumb} />,
  },
  { key: 'title', label: 'Title' },
  { key: 'startDate', label: 'Date', render: (row) => formatDate(row.startDate) },
  { key: 'location', label: 'Location' },
  { key: 'isPublished', label: 'Status', render: (row) => (row.isPublished ? 'Published' : 'Draft') },
];

function EventsAdmin() {
  const { data: events, loading, refetch } = useFetch(getAllEventsAdmin, []);

  async function handleDelete(row) {
    await deleteEvent(row._id);
    refetch();
  }

  if (loading) return <Loader />;

  return (
    <div>
      <AdminPageHeader title="Events" addTo="/admin/events/new" />
      <AdminTable
        columns={columns}
        rows={events || []}
        editPath={(row) => `/admin/events/${row._id}/edit`}
        onDelete={handleDelete}
        emptyTitle="No events yet"
      />
    </div>
  );
}

export default EventsAdmin;
