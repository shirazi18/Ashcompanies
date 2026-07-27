import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './AdminLayout.module.css';

const navItems = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/courses', label: 'Courses' },
  { to: '/admin/guides', label: 'PDF Guides' },
  { to: '/admin/news', label: 'News' },
  { to: '/admin/events', label: 'Events' },
  { to: '/admin/team', label: 'Team' },
  { to: '/admin/social', label: 'Social Links' },
  { to: '/admin/messages', label: 'Messages' },
  { to: '/admin/settings', label: 'Settings' },
];

function AdminLayout() {
  const { admin, logout } = useAuth();

  function handleLogout() {
    if (window.confirm('Log out of the admin panel?')) {
      logout();
    }
  }

  return (
    <div className={styles.wrap}>
      <aside className={styles.sidebar}>
        <span className={styles.logo}>Ash Academy</span>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <span className={styles.adminName}>{admin?.name}</span>
          <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
            Log Out
          </button>
        </header>
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
