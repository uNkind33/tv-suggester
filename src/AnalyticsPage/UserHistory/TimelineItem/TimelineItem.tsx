import type { EventCategory } from '@shared/analytics'
import styles from './TimelineItem.module.css'

interface Props {
  time: string
  icon: string
  text: string
  category: EventCategory
  isProblem: boolean
}

export default function TimelineItem({ time, icon, text, category, isProblem }: Props) {
  return (
    <li className={styles.item} data-category={category} data-problem={isProblem}>
      <time className={styles.time}>{time}</time>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.text}>{text}</span>
    </li>
  )
}
