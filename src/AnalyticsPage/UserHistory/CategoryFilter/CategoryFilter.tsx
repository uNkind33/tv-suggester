import type { FilterChip } from '@/AnalyticsPage/UserHistory/logic/usePresenter'
import styles from './CategoryFilter.module.css'

interface Props {
  filters: FilterChip[]
}

export default function CategoryFilter({ filters }: Props) {
  return (
    <div className={styles.root} role="group" aria-label="Filter by category">
      {filters.map((filter) => (
        <button key={filter.value} className={styles.chip} onClick={filter.onSelect} aria-pressed={filter.isActive}>
          {filter.label} · {filter.count}
        </button>
      ))}
    </div>
  )
}
