import type { AnalyticsEventType, AnalyticsPayloads } from '@shared/analytics'
import { postAnalyticsEvent } from '@/api/analytics'
import { useFlagsStore } from '@/store/flagsStore'

/** У события без данных второй аргумент не нужен: `trackEvent('logout')`. */
type Args<T extends AnalyticsEventType> = keyof AnalyticsPayloads[T] extends never ? [] : [payload: AnalyticsPayloads[T]]

/**
 * Записать действие пользователя в аналитику (какие события бывают — `shared/analytics.ts`).
 * Не падает и не возвращает результата: итог отправки действию не важен. Промис нужен только тем, кому важен порядок запросов.
 */
export function trackEvent<T extends AnalyticsEventType>(type: T, ...[payload]: Args<T>): Promise<void> {
  return postAnalyticsEvent({ type, payload: payload ?? {}, at: Date.now(), flags: useFlagsStore.getState().flags })
}
