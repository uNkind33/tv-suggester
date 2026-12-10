import { postLogout } from '@/api/auth'
import { endSession } from '@/tasks/endSession'
import { trackEvent } from '@/tasks/trackEvent'

export const LOGOUT_TRACK_WAIT_MS = 1000

export type LogoutResult = { error: null }

/**
 * Выйти. Сначала просим сервер забыть токен, но локальный выход от ответа не зависит:
 * недоступный сервер не должен держать человека «вошедшим». Забытый на сервере токен ничего
 * не откроет, пока его не знает клиент.
 */
export async function logout(): Promise<LogoutResult> {
  // событие должно дойти, пока токен жив (иначе запишется на гостя), но недоступный сервер не держит выход дольше секунды
  await Promise.race([trackEvent('logout'), new Promise((resolve) => setTimeout(resolve, LOGOUT_TRACK_WAIT_MS))])
  try {
    await postLogout()
  } catch {
    // сервер недоступен или сессии уже нет: итог один
  }
  endSession()
  return { error: null }
}
