import { useAnalyticsStore } from '@/store/analyticsStore'
import type { LoadResult } from './loadAnalyticsUsers'
import { loadUserHistory } from './loadUserHistory'

/** Выбрать пользователя в списке: чужая история с экрана уходит сразу, свою загружаем. */
export async function selectAnalyticsUser(key: string): Promise<LoadResult> {
  if (key === useAnalyticsStore.getState().selectedKey) return { error: null }

  useAnalyticsStore.setState({ selectedKey: key, history: null })
  return loadUserHistory()
}
