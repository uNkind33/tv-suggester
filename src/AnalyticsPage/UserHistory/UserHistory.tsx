import StateMessage from '@/components/StateMessage/StateMessage'
import CategoryFilter from './CategoryFilter/CategoryFilter'
import HistorySummary from './HistorySummary/HistorySummary'
import TimelineItem from './TimelineItem/TimelineItem'
import styles from './UserHistory.module.css'
import { usePresenter } from './logic/usePresenter'

export default function UserHistory() {
  const { view, title, emptyText, ariaLabel, errorText, retry, stats, filters, visits } = usePresenter()

  if (view === 'skeleton') return <div className={styles.skeleton} aria-busy="true" />
  if (view === 'error') {
    return <StateMessage icon="📡" title="Couldn't load history" text={errorText} actionLabel="Retry" onAction={retry} />
  }
  if (view === 'empty') {
    return <StateMessage icon="🕳️" title="No actions yet" text={emptyText} />
  }

  return (
    <section className={styles.root} aria-label={ariaLabel}>
      <h2 className={styles.title}>{title}</h2>
      <HistorySummary stats={stats} />
      <CategoryFilter filters={filters} />
      {visits.map((visit) => (
        <article key={visit.id} className={styles.visit}>
          <h3 className={styles.visitTitle}>
            {visit.title} <span className={styles.visitMeta}>{visit.meta}</span>
          </h3>
          <ol className={styles.timeline}>
            {visit.items.map((item) => (
              <TimelineItem key={item.id} {...item} />
            ))}
          </ol>
        </article>
      ))}
    </section>
  )
}
