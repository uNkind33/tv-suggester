// Контракт аналитики: какие события бывают и как выглядят. Единственное место, где они описаны:
// клиент по нему отправляет, сервер по нему проверяет, страница аналитики по нему рисует историю.

/** Данные события: плоский объект, чтобы его можно было безопасно хранить и показывать. */
type AnalyticsValue = string | number | boolean
export type AnalyticsPayload = Record<string, AnalyticsValue>
type NoData = Record<never, never>

export type PageName = 'home' | 'login' | 'analytics'

/** Какие данные несёт каждое событие. Новое событие — запись здесь и в `EVENT_CATEGORY`. */
export interface AnalyticsPayloads {
  page_view: { page: PageName }
  login_succeeded: NoData
  login_failed: { error: string }
  logout: NoData
  session_expired: NoData
  search_performed: { term: string }
  search_cleared: NoData
  search_results: { term: string; total: number }
  search_empty: { term: string }
  search_failed: { error: string }
  search_retried: NoData
  genre_selected: { genre: string }
  genre_reset: NoData
  page_changed: { from: number; to: number }
  favorite_added: { showId: number; showName: string }
  favorite_removed: { showId: number; showName: string }
  favorite_failed: { error: string }
  favorite_blocked_guest: { showId: number; showName: string }
  favorites_opened: NoData
  favorites_clear_requested: { count: number }
  favorites_cleared: { count: number }
  favorites_clear_cancelled: NoData
}

export type AnalyticsEventType = keyof AnalyticsPayloads

export const EVENT_CATEGORIES = ['navigation', 'auth', 'search', 'browse', 'favorites'] as const
export type EventCategory = (typeof EVENT_CATEGORIES)[number]

/** Категория нужна странице аналитики: цвет и фильтр истории. Record не даст забыть новое событие. */
export const EVENT_CATEGORY: Record<AnalyticsEventType, EventCategory> = {
  page_view: 'navigation',
  login_succeeded: 'auth',
  login_failed: 'auth',
  logout: 'auth',
  session_expired: 'auth',
  search_performed: 'search',
  search_cleared: 'search',
  search_results: 'search',
  search_empty: 'search',
  search_failed: 'search',
  search_retried: 'search',
  genre_selected: 'browse',
  genre_reset: 'browse',
  page_changed: 'browse',
  favorite_added: 'favorites',
  favorite_removed: 'favorites',
  favorite_failed: 'favorites',
  favorite_blocked_guest: 'favorites',
  favorites_opened: 'favorites',
  favorites_clear_requested: 'favorites',
  favorites_cleared: 'favorites',
  favorites_clear_cancelled: 'favorites',
}

export const isAnalyticsEventType = (value: unknown): value is AnalyticsEventType =>
  typeof value === 'string' && Object.hasOwn(EVENT_CATEGORY, value)

/** Самая длинная строка в данных события и в `visitorId`: остальное сервер обрезает. */
export const MAX_ANALYTICS_STRING = 100

/** Что присылает клиент. Кто это сделал (email), решает сервер по токену, а не клиент. */
export interface AnalyticsEventInput {
  type: AnalyticsEventType
  payload: AnalyticsPayload
  /** Время на часах клиента, мс. */
  at: number
  /** Случайный id браузера: так различаем гостей внутри группы анонимов. */
  visitorId: string
  /** Значения feature flags в момент события: можно сравнивать, как ведут себя разные варианты. */
  flags: Record<string, string>
}

export interface AnalyticsEvent extends AnalyticsEventInput {
  id: string
  /** Email вошедшего или `null` у гостя. */
  email: string | null
}

/** Ключ группы анонимов в адресе и списке. Email с таким значением быть не может: в нём есть `@`. */
export const ANONYMOUS_KEY = 'anonymous'

/** Строка списка пользователей на странице аналитики. */
export interface AnalyticsUser {
  /** Email или `ANONYMOUS_KEY`. */
  key: string
  eventsCount: number
  /** Время последнего события, мс; `null`, если событий ещё нет. */
  lastEventAt: number | null
}

export interface UserHistory {
  user: AnalyticsUser
  /** По времени, старые первыми. */
  events: AnalyticsEvent[]
}
