import type { AnalyticsEvent } from '@shared/analytics'

/** События в памяти процесса: ключ группы (email или `anonymous`) -> события в порядке прихода. */
const events: Record<string, AnalyticsEvent[]> = {}

export const hasEvents = (key: string): boolean => Object.hasOwn(events, key)

export const countEvents = (key: string): number => (hasEvents(key) ? events[key].length : 0)

/** Копия: вызывающий может сортировать её, не трогая хранилище. */
export const readEvents = (key: string): AnalyticsEvent[] => (hasEvents(key) ? [...events[key]] : [])

export const listEventKeys = (): string[] => Object.keys(events)

export const appendEvent = (key: string, event: AnalyticsEvent): void => {
  ;(events[key] ??= []).push(event)
}

export const dropOldestEvent = (key: string): void => {
  events[key]?.shift()
}
