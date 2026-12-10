import type { ApiErrorCode } from '@shared/api'
import { deleteAllFavorites } from '@/api/favorites'
import { useAuthStore } from '@/store/authStore'
import { useFavoritesStore } from '@/store/favoritesStore'
import { handleApiError } from '@/tasks/handleApiError'
import { trackEvent } from '@/tasks/trackEvent'

export type ClearFavoritesResult = { error: null } | { error: ApiErrorCode }

/**
 * Очистить всё избранное. Стор очищаем сразу, не дожидаясь сервера (optimistic UI);
 * если сервер ответил ошибкой, возвращаем список. Удалённые отмечаем в `changes`,
 * чтобы поздний ответ загрузки списка их не воскресил. Если пользователь успел выйти, возвращать некому.
 */
export async function clearFavorites(): Promise<ClearFavoritesResult> {
  const email = useAuthStore.getState().user?.email
  const isSameUser = () => useAuthStore.getState().user?.email === email
  const before = useFavoritesStore.getState()
  const removed = Object.fromEntries(before.items.map((show) => [show.id, null]))
  useFavoritesStore.setState({ items: [], changes: { ...before.changes, ...removed } })

  try {
    await deleteAllFavorites()
    if (isSameUser()) trackEvent('favorites_cleared', { count: before.items.length })
    return { error: null }
  } catch (error) {
    const code = handleApiError(error)
    // `unauthorized`: сессии нет, возвращать нечего
    if (code !== 'unauthorized' && isSameUser()) {
      useFavoritesStore.setState({ items: before.items, changes: before.changes })
    }
    return { error: code }
  }
}
