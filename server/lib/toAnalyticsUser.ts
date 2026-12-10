import type { AnalyticsEvent, AnalyticsUser } from '@shared/analytics'

/** Строка списка пользователей по событиям группы: сколько их и когда было последнее. */
export function toAnalyticsUser(key: string, events: AnalyticsEvent[]): AnalyticsUser {
  const lastEventAt = events.reduce<number | null>((max, event) => (max === null || event.at > max ? event.at : max), null)
  return { key, eventsCount: events.length, lastEventAt }
}
