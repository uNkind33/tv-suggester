import type { ApiErrorCode } from '@shared/api'
import { toApiErrorCode } from '@/api/httpClient'
import { endSession } from './endSession'
import { trackEvent } from './trackEvent'

/** Ошибка запроса личных данных → код. `unauthorized` значит, что сессии больше нет: заканчиваем её здесь, а не в каждой task. */
export function handleApiError(error: unknown): ApiErrorCode {
  const code = toApiErrorCode(error)
  if (code === 'unauthorized') {
    trackEvent('session_expired')
    endSession()
  }
  return code
}
