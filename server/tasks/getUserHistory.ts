import { ANONYMOUS_KEY, type UserHistory } from '@shared/analytics'
import type { ErrorCode } from '@shared/api'
import { toAnalyticsUser } from '@/lib/toAnalyticsUser'
import { hasEvents, readEvents } from '@/storage/analytics'

export type GetUserHistoryResult = ({ error: null } & UserHistory) | { error: ErrorCode }

/** История действий одной группы по времени, старые первыми. Неизвестный пользователь — `not-found`. */
export function getUserHistory(key: string): GetUserHistoryResult {
  if (key !== ANONYMOUS_KEY && !hasEvents(key)) return { error: 'not-found' }

  const events = readEvents(key).sort((a, b) => a.at - b.at)
  return { error: null, user: toAnalyticsUser(key, events), events }
}
