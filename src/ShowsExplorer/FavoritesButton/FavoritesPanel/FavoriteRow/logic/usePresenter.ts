import type { Show } from '@shared/api'
import { getShowBasics } from '@/ShowsExplorer/logic/getShowBasics'
import { useToggleFavorite } from '@/ShowsExplorer/logic/useToggleFavorite'

export function usePresenter(show: Show) {
  const { isPending, toggle } = useToggleFavorite(show)

  return {
    thumbUrl: show.image?.medium ?? null,
    meta: [getShowBasics(show).year, show.genres.join(' · ')].filter(Boolean).join(' · '),
    removeLabel: `Remove ${show.name} from favorites`,
    isPending,
    onRemove: toggle,
  }
}
