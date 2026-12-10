import { loadShows, type LoadShowsResult } from '@/ShowsExplorer/logic/tasks/loadShows'
import { useSearchStore } from '@/store/searchStore'
import { trackEvent } from '@/tasks/trackEvent'

/** Выбрать жанр или снять фильтр (`null`). Страница прошлого фильтра не подходит к новому. */
export async function selectGenre(genre: string | null): Promise<LoadShowsResult> {
  if (genre === useSearchStore.getState().genre) return { error: null }

  useSearchStore.setState({ genre, page: 1 })
  if (genre) trackEvent('genre_selected', { genre })
  else trackEvent('genre_reset')
  return loadShows()
}
