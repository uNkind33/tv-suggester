import type { ApiErrorCode } from '@shared/api'
import { toApiErrorCode } from '@/api/httpClient'
import { fetchAnalyticsUsers } from '@/api/analytics'
import { useAnalyticsStore } from '@/store/analyticsStore'

export interface LoadResult {
  error: ApiErrorCode | null
}

/** Загрузить список тех, по кому собрана аналитика (первой идёт группа анонимов). */
export async function loadAnalyticsUsers(): Promise<LoadResult> {
  useAnalyticsStore.setState({ usersStatus: 'loading', usersError: null })
  try {
    const users = await fetchAnalyticsUsers()
    useAnalyticsStore.setState({ users, usersStatus: 'success' })
    return { error: null }
  } catch (error) {
    const code = toApiErrorCode(error)
    useAnalyticsStore.setState({ usersStatus: 'error', usersError: code })
    return { error: code }
  }
}
