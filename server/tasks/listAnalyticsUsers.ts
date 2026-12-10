import { ANONYMOUS_KEY, type AnalyticsUser } from '@shared/analytics'
import { toAnalyticsUser } from '@/lib/toAnalyticsUser'
import { listEventKeys, readEvents } from '@/storage/analytics'

const describe = (key: string): AnalyticsUser => toAnalyticsUser(key, readEvents(key))

/** Все, по кому есть события. Группа анонимов всегда первая (даже пустая), остальные — недавно активные выше. */
export function listAnalyticsUsers(): AnalyticsUser[] {
  const people = listEventKeys()
    .filter((key) => key !== ANONYMOUS_KEY)
    .map(describe)
    .sort((a, b) => (b.lastEventAt ?? 0) - (a.lastEventAt ?? 0))
  return [describe(ANONYMOUS_KEY), ...people]
}
