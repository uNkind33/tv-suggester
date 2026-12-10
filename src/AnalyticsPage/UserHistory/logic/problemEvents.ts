import type { AnalyticsEventType } from '@shared/analytics'

/** События, после которых у человека что-то не получилось: продуктовой команде их надо видеть сразу. */
export const PROBLEM_EVENTS: ReadonlySet<AnalyticsEventType> = new Set([
  'login_failed',
  'session_expired',
  'search_failed',
  'favorite_failed',
])
