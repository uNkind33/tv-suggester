import { Link } from '@/lib/locations'
import styles from './AnalyticsPage.module.css'
import UserHistory from './UserHistory/UserHistory'
import UserList from './UserList/UserList'
import { usePresenter } from './logic/usePresenter'

export default function AnalyticsPage() {
  const { homePath, isRefreshing, refreshLabel, onRefresh } = usePresenter()

  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <Link className={styles.btn} to={homePath}>
          ← Shows
        </Link>
        <button className={styles.btn} onClick={onRefresh} disabled={isRefreshing}>
          {refreshLabel}
        </button>
      </header>
      <h1 className={styles.title}>Analytics</h1>
      <div className={styles.layout}>
        <UserList />
        <UserHistory />
      </div>
    </main>
  )
}
