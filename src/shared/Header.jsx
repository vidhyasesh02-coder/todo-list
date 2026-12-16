
import { useAuth } from '../contexts/useAuth';
import Logoff from '../features/Logoff';
import Navigation from './Navigation';
import styles from '../components/Header.module.css';

function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.logo}>Todo List Tracker Application</h1>

        <Navigation />

        {isAuthenticated && <Logoff />}
      </div>
    </header>
  );
}

export default Header;
