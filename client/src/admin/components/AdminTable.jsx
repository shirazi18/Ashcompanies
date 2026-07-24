import { Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import styles from './AdminTable.module.css';

// columns: [{ key, label, render?(row) }]
function AdminTable({ columns, rows, editPath, onDelete, emptyTitle = 'Nothing here yet' }) {
  if (!rows.length) {
    return <EmptyState title={emptyTitle} />;
  }

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            <th className={styles.actionsCol}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
              ))}
              <td className={styles.actionsCol}>
                <div className={styles.actions}>
                  <Link to={editPath(row)} className={styles.editLink}>
                    Edit
                  </Link>
                  <button
                    type="button"
                    className={styles.deleteBtn}
                    onClick={() => {
                      if (window.confirm('Delete this item? This cannot be undone.')) {
                        onDelete(row);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminTable;
