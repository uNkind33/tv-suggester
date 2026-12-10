import { useEffect } from 'react'
import { usePageView } from '@/hooks/usePageView'
import { HOME_PATH } from '@/lib/locations'
import { useAnalyticsStore } from '@/store/analyticsStore'
import { refreshAnalytics } from './tasks/refreshAnalytics'

export function usePresenter() {
  usePageView('analytics')
  const isRefreshing = useAnalyticsStore(
    (state) => state.usersStatus === 'loading' || state.historyStatus === 'loading',
  )

  // событие «страница открыта», а не реакция на store
  useEffect(() => {
    void refreshAnalytics()
  }, [])

  return {
    homePath: HOME_PATH,
    isRefreshing,
    refreshLabel: isRefreshing ? 'Refreshing…' : 'Refresh',
    onRefresh: () => void refreshAnalytics(),
  }
}
