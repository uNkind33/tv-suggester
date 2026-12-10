import type { Show } from '@shared/api'
import { useFlagsStore } from '@/store/flagsStore'
import { getShowBasics } from '@/ShowsExplorer/logic/getShowBasics'

export function usePresenter(show: Show) {
  const isNeon = useFlagsStore((state) => state.flags.showCardDesign === 'neon')
  const rating = show.rating.average

  return {
    isNeon,
    ...getShowBasics(show),
    ratingLabel: rating === null ? null : `★ ${rating}`,
    genresLabel: show.genres.join(' · '),
  }
}
