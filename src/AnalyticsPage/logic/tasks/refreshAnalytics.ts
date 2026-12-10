import { loadAnalyticsUsers, type LoadResult } from './loadAnalyticsUsers'
import { loadUserHistory } from './loadUserHistory'

/** Страница открыта или нажали «Refresh»: обновляем список и историю выбранного (по умолчанию это группа анонимов). */
export async function refreshAnalytics(): Promise<LoadResult> {
  const [users, history] = await Promise.all([loadAnalyticsUsers(), loadUserHistory()])
  return { error: users.error ?? history.error }
}
