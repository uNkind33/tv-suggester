import type { Show } from '@shared/api'
import { getShowBasics } from '@/ShowsExplorer/ShowList/ShowCard/logic/getShowBasics'

/** Сколько жанров помещается чипами в карточку. */
export const MAX_CHIPS = 3

export function usePresenter(show: Show) {
  const rating = show.rating.average

  return {
    ...getShowBasics(show),
    ratingLabel: rating === null ? null : rating.toFixed(1),
    chips: show.genres.slice(0, MAX_CHIPS),
  }
}
