import type { Stat } from '@/AnalyticsPage/UserHistory/logic/getSummary'
import styles from './HistorySummary.module.css'

interface Props {
  stats: Stat[]
}

export default function HistorySummary({ stats }: Props) {
  return (
    <dl className={styles.grid}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.card} data-problem={stat.isProblem === true && stat.value > 0}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
