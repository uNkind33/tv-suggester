import type { ApiErrorCode } from '@shared/api'
import { toApiErrorCode } from '@/api/httpClient'
import { endSession } from './endSession'

/** Ошибка запроса личных данных → код. `unauthorized` значит, что сессии больше нет: заканчиваем её здесь, а не в каждой task. */
export function handleApiError(error: unknown): ApiErrorCode {
  const code = toApiErrorCode(error)
  if (code === 'unauthorized') endSession()
  return code
}
