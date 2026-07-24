import useFetch from '../../../hooks/useFetch';
import Loader from '../../../components/common/Loader';
import AdminPageHeader from '../../components/AdminPageHeader';
import AdminTable from '../../components/AdminTable';
import tableStyles from '../../components/AdminTable.module.css';
import { getTeam, deleteTeamMember } from '../../../api/team';

const columns = [
  {
    key: 'profileImage',
    label: '',
    render: (row) => <img src={row.profileImage.url} alt="" className={tableStyles.thumbRound} />,
  },
  { key: 'fullName', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'order', label: 'Order' },
];

function TeamAdmin() {
  const { data: team, loading, refetch } = useFetch(getTeam, []);

  async function handleDelete(row) {
    await deleteTeamMember(row._id);
    refetch();
  }

  if (loading) return <Loader />;

  return (
    <div>
      <AdminPageHeader title="Team Members" addTo="/admin/team/new" />
      <AdminTable
        columns={columns}
        rows={team || []}
        editPath={(row) => `/admin/team/${row._id}/edit`}
        onDelete={handleDelete}
        emptyTitle="No team members yet"
      />
    </div>
  );
}

export default TeamAdmin;
