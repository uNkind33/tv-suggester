import type { ApiErrorCode } from '@shared/api'

const OUR_SIDE = 'Something went wrong on our side. Please try again.'

const TEXTS: Record<ApiErrorCode, string> = {
  network: "Can't reach the server. Check your connection and try again.",
  server: OUR_SIDE,
  upstream: OUR_SIDE,
  'not-found': 'This user has no analytics anymore.',
  'bad-request': 'The request was not accepted.',
  unauthorized: 'Please log in and try again.',
}

/** Текст ошибки загрузки аналитики по коду из task. */
export const getAnalyticsErrorText = (code: ApiErrorCode): string => TEXTS[code]
