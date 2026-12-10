import type { AnalyticsEvent, AnalyticsEventType } from '@shared/analytics'
import { PROBLEM_EVENTS } from './problemEvents'

export interface Stat {
  label: string
  value: number
  isProblem?: boolean
}

/** Цифры, по которым продуктовая команда быстро видит, что с этим пользователем не так и что ему интересно. */
export function getSummary(events: AnalyticsEvent[], visitsCount: number): Stat[] {
  const count = (type: AnalyticsEventType) => events.filter((event) => event.type === type).length

  return [
    { label: 'Actions', value: events.length },
    { label: 'Visits', value: visitsCount },
    { label: 'Searches', value: count('search_performed') },
    { label: 'Empty results', value: count('search_empty') },
    { label: 'Favorites added', value: count('favorite_added') },
    { label: 'Blocked as guest', value: count('favorite_blocked_guest') },
    { label: 'Problems', value: events.filter((event) => PROBLEM_EVENTS.has(event.type)).length, isProblem: true },
  ]
}
