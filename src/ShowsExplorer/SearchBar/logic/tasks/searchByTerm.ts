import { MIN_QUERY_LENGTH } from '@shared/api'
import { loadShows, type LoadShowsResult } from '@/ShowsExplorer/logic/tasks/loadShows'
import { useSearchStore } from '@/store/searchStore'
import { useShowsStore } from '@/store/showsStore'
import { trackEvent } from '@/tasks/trackEvent'

/**
 * Искать по новому запросу. Жанр и страница от прошлой выдачи теряют смысл, поэтому
 * сбрасываются. Тот же запрос повторяем, только если он упал.
 */
export async function searchByTerm(term: string): Promise<LoadShowsResult> {
  const isSameTerm = term === useSearchStore.getState().term
  if (isSameTerm && useShowsStore.getState().status !== 'error') return { error: null }

  useSearchStore.setState({ term, genre: null, page: 1 })
  if (term === '') trackEvent('search_cleared')
  if (term.length < MIN_QUERY_LENGTH) return loadShows()

  trackEvent('search_performed', { term })
  const result = await loadShows()

  // итог берём из ответа на этот запрос, а не из store: пока он шёл, жанр или страница могли смениться.
  // Если нас отменил новый запрос, `total` нет, и итог запишет тот запрос.
  if (result.total === 0) trackEvent('search_empty', { term })
  else if (result.total !== undefined) trackEvent('search_results', { term, total: result.total })
  return result
}
