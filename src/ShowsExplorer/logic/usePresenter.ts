import { usePageView } from '@/hooks/usePageView'
import { useShowsStore } from '@/store/showsStore'
import { trackEvent } from '@/tasks/trackEvent'
import { loadShows } from './tasks/loadShows'

export function usePresenter() {
  usePageView('home')
  const data = useShowsStore((state) => state.data)
  const status = useShowsStore((state) => state.status)
  const error = useShowsStore((state) => state.error)

  return {
    genres: data?.genres ?? [],
    visibleShows: data?.items ?? [],
    totalPages: data?.totalPages ?? 1,
    status,
    isLoading: status === 'loading',
    error,
    retry: () => {
      trackEvent('search_retried')
      return loadShows()
    },
  }
}
