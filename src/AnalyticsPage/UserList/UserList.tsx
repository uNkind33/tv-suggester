import StateMessage from '@/components/StateMessage/StateMessage'
import styles from './UserList.module.css'
import { usePresenter } from './logic/usePresenter'

export default function UserList() {
  const { view, errorText, retry, rows } = usePresenter()

  if (view === 'skeleton') return <div className={styles.skeleton} aria-busy="true" />
  if (view === 'error') {
    return (
      <StateMessage icon="📡" title="Couldn't load users" text={errorText} actionLabel="Retry" onAction={retry} />
    )
  }

  return (
    <ul className={styles.list} aria-label="Users">
      {rows.map((row) => (
        <li key={row.key}>
          <button className={styles.row} onClick={row.onSelect} aria-pressed={row.isSelected} data-anonymous={row.isAnonymous}>
            <span className={styles.avatar}>{row.initial}</span>
            <span className={styles.text}>
              <span className={styles.name}>{row.name}</span>
              <span className={styles.meta}>{row.meta}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
