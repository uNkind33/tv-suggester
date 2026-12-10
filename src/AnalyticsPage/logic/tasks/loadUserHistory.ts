import { fetchUserHistory } from '@/api/analytics'
import { toApiErrorCode } from '@/api/httpClient'
import { useAnalyticsStore } from '@/store/analyticsStore'
import type { LoadResult } from './loadAnalyticsUsers'

/**
 * Загрузить историю выбранного пользователя. Пока шёл запрос, выбор мог смениться:
 * тогда ответ чужой, store не трогаем, а итог запишет запрос нового выбора.
 */
export async function loadUserHistory(): Promise<LoadResult> {
  const key = useAnalyticsStore.getState().selectedKey
  const isCurrent = () => useAnalyticsStore.getState().selectedKey === key

  useAnalyticsStore.setState({ historyStatus: 'loading', historyError: null })
  try {
    const history = await fetchUserHistory(key)
    if (isCurrent()) useAnalyticsStore.setState({ history, historyStatus: 'success' })
    return { error: null }
  } catch (error) {
    const code = toApiErrorCode(error)
    if (isCurrent()) useAnalyticsStore.setState({ historyStatus: 'error', historyError: code })
    return { error: code }
  }
}
