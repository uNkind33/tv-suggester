import { Link } from '@/lib/locations'
import styles from './UserBar.module.css'
import { usePresenter } from './logic/usePresenter'

export default function UserBar() {
  const { isLoggedIn, email, loginPath, analyticsPath, logoutLabel, isPending, onLogout } = usePresenter()

  return (
    <div className={styles.root}>
      {isLoggedIn && <span className={styles.email}>{email}</span>}
      <div className={styles.actions}>
        <Link className={styles.btn} to={analyticsPath}>
          Analytics
        </Link>
        {isLoggedIn ? (
          <button className={styles.btn} onClick={onLogout} disabled={isPending}>
            {logoutLabel}
          </button>
        ) : (
          <Link className={styles.btn} to={loginPath}>
            Log in
          </Link>
        )}
      </div>
    </div>
  )
}
