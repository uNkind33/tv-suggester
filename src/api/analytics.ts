import type { AnalyticsEventInput, AnalyticsUser, UserHistory } from '@shared/analytics'
import { createId } from '@/lib/id'
import { readStorage, writeStorage } from '@/lib/storage'
import { request } from './httpClient'

const VISITOR_KEY = 'tv-visitor'

let visitorId: string | null = null

function saveNewVisitorId(): string {
  const created = createId()
  writeStorage(VISITOR_KEY, created)
  return created
}

/** Случайный id этого браузера: так различаем гостей в группе анонимов. Владелец один — api/ (как у токена). */
const getVisitorId = (): string => (visitorId ??= readStorage(VISITOR_KEY) ?? saveNewVisitorId())

/**
 * Отправить событие. Аналитика не должна тормозить или ломать интерфейс, поэтому ошибки глотаем: промис всегда успешный,
 * а ждать его нужно только там, где важен порядок запросов.
 * Кто это сделал, сервер определяет по токену, который `request` добавляет сам.
 */
export function postAnalyticsEvent(event: Omit<AnalyticsEventInput, 'visitorId'>): Promise<void> {
  return request<void>('/api/analytics/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...event, visitorId: getVisitorId() }),
    keepalive: true, // событие «ушёл со страницы» не должно потеряться
  }).catch(() => {})
}

export const fetchAnalyticsUsers = () => request<AnalyticsUser[]>('/api/analytics/users')

export const fetchUserHistory = (key: string) =>
  request<UserHistory>(`/api/analytics/users/${encodeURIComponent(key)}`)
