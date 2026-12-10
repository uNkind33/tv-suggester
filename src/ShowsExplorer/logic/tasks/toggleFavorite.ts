import type { ApiErrorCode, Show } from '@shared/api'
import { deleteFavorite, putFavorite } from '@/api/favorites'
import { useAuthStore } from '@/store/authStore'
import { useFavoritesStore } from '@/store/favoritesStore'
import { handleApiError } from '@/tasks/handleApiError'
import { trackEvent } from '@/tasks/trackEvent'

export type ToggleFavoriteResult =
  | { error: null; isFavorite: boolean }
  | { error: ApiErrorCode }

const add = (show: Show) =>
  useFavoritesStore.setState((state) => ({
    items: state.items.some((item) => item.id === show.id) ? state.items : [show, ...state.items],
    changes: { ...state.changes, [show.id]: show },
  }))

const remove = (id: number) =>
  useFavoritesStore.setState((state) => ({
    items: state.items.filter((item) => item.id !== id),
    changes: { ...state.changes, [id]: null },
  }))

const setPending = (id: number, isPending: boolean) =>
  useFavoritesStore.setState((state) => ({
    pendingIds: isPending ? [...state.pendingIds, id] : state.pendingIds.filter((p) => p !== id),
  }))

/**
 * Добавить шоу в избранное или убрать. Стор меняем сразу, не дожидаясь сервера
 * (optimistic UI); если сервер ответил ошибкой, откатываем. Сам список хранит backend.
 * Пока запрос по шоу идёт, его id лежит в `pendingIds`: вызывающий не должен стартовать второй.
 * Избранное только у вошедших: гостю отвечаем `unauthorized`, не трогая ни store, ни сеть.
 * Если пока шёл запрос, пользователь вышел или сменился, откат и `pendingIds` не трогаем: store уже чужой.
 */
export async function toggleFavorite(show: Show): Promise<ToggleFavoriteResult> {
  const email = useAuthStore.getState().user?.email
  if (!email) {
    trackEvent('favorite_blocked_guest', { showId: show.id, showName: show.name })
    return { error: 'unauthorized' }
  }
  const isSameUser = () => useAuthStore.getState().user?.email === email

  const wasFavorite = useFavoritesStore.getState().items.some((item) => item.id === show.id)

  setPending(show.id, true)
  if (wasFavorite) remove(show.id)
  else add(show)

  try {
    if (wasFavorite) await deleteFavorite(show.id)
    else await putFavorite(show.id)
    // событие уходит с токеном, который есть сейчас: если пользователь сменился, оно чужое
    if (isSameUser()) trackEvent(wasFavorite ? 'favorite_removed' : 'favorite_added', { showId: show.id, showName: show.name })
    return { error: null, isFavorite: !wasFavorite }
  } catch (error) {
    const code = handleApiError(error)
    // `unauthorized`: сессии нет, откатывать нечего и событие писать некому
    if (code !== 'unauthorized' && isSameUser()) {
      trackEvent('favorite_failed', { error: code })
      if (wasFavorite) add(show)
      else remove(show.id)
    }
    return { error: code }
  } finally {
    if (isSameUser()) setPending(show.id, false)
  }
}
