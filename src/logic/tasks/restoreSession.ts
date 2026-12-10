import type { ApiErrorCode } from '@shared/api'
import { fetchCurrentUser } from '@/api/auth'
import { getToken } from '@/api/session'
import { handleApiError } from '@/tasks/handleApiError'
import { startSession } from '@/tasks/startSession'

export type RestoreSessionResult =
  | { error: null; favoritesError: ApiErrorCode | null }
  | { error: ApiErrorCode }

/**
 * При запуске приложения: если в браузере остался токен, спросить сервер, чей он.
 * Токен, который сервер не знает (его перезапускали), молча сбрасываем: человек просто гость.
 */
export async function restoreSession(): Promise<RestoreSessionResult> {
  if (!getToken()) return { error: null, favoritesError: null }

  try {
    const user = await fetchCurrentUser()
    const { favoritesError } = await startSession(user)
    // сессия пропала между проверкой и загрузкой избранного: `endSession` уже всё сделала, человек гость
    return { error: null, favoritesError: favoritesError === 'unauthorized' ? null : favoritesError }
  } catch (error) {
    const code = handleApiError(error)
    // `unauthorized`: токен протух, `handleApiError` уже закончила сессию, человек гость
    return code === 'unauthorized' ? { error: null, favoritesError: null } : { error: code }
  }
}
