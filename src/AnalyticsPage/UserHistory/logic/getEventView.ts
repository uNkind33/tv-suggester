import {
  EVENT_CATEGORY,
  type AnalyticsEvent,
  type AnalyticsEventType,
  type AnalyticsPayload,
  type AnalyticsPayloads,
  type EventCategory,
} from '@shared/analytics'
import { PROBLEM_EVENTS } from './problemEvents'

/** Как человек прочтёт событие. Record по всем типам: новое событие без текста не соберётся. */
const TEXTS: { [T in AnalyticsEventType]: (payload: AnalyticsPayloads[T]) => string } = {
  page_view: ({ page }) => `Opened the ${page === 'home' ? 'shows' : page} page`,
  login_succeeded: () => 'Logged in',
  login_failed: ({ error }) => `Login failed (${error})`,
  logout: () => 'Logged out',
  session_expired: () => 'Login expired: the server no longer recognised the saved session',
  search_performed: ({ term }) => `Searched for “${term}”`,
  search_cleared: () => 'Cleared the search',
  search_results: ({ term, total }) => `Found ${total} results for “${term}”`,
  search_empty: ({ term }) => `Found nothing for “${term}”`,
  search_failed: ({ error }) => `Search failed (${error})`,
  search_retried: () => 'Retried the search',
  genre_selected: ({ genre }) => `Filtered by genre ${genre}`,
  genre_reset: () => 'Removed the genre filter',
  page_changed: ({ from, to }) => `Went from page ${from} to page ${to}`,
  favorite_added: ({ showName }) => `Added “${showName}” to favorites`,
  favorite_removed: ({ showName }) => `Removed “${showName}” from favorites`,
  favorite_failed: ({ error }) => `Couldn't update favorites (${error})`,
  favorite_blocked_guest: ({ showName }) => `Tried to favorite “${showName}” without logging in`,
  favorites_opened: () => 'Opened the favorites list',
  favorites_clear_requested: ({ count }) => `Asked to clear ${count} favorites`,
  favorites_cleared: ({ count }) => `Cleared ${count} favorites`,
  favorites_clear_cancelled: () => 'Changed their mind about clearing favorites',
}

const CATEGORY_ICONS: Record<EventCategory, string> = {
  navigation: '🧭',
  auth: '🔑',
  search: '🔎',
  browse: '🗂️',
  favorites: '★',
}

interface EventView {
  text: string
  icon: string
  category: EventCategory
  isProblem: boolean
}

export function getEventView(event: AnalyticsEvent): EventView {
  const describe = TEXTS[event.type] as (payload: AnalyticsPayload) => string
  const isProblem = PROBLEM_EVENTS.has(event.type)
  const category = EVENT_CATEGORY[event.type]
  return { text: describe(event.payload), icon: isProblem ? '⚠️' : CATEGORY_ICONS[category], category, isProblem }
}
