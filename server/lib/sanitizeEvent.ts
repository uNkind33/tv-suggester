import {
  isAnalyticsEventType,
  MAX_ANALYTICS_STRING,
  type AnalyticsEventInput,
  type AnalyticsPayload,
} from '@shared/analytics'

const MAX_KEYS = 10
/** Событие старше этого считаем ошибкой часов клиента: время заменяется на «сейчас». */
export const MAX_EVENT_AGE_MS = 30 * 24 * 60 * 60 * 1000
const VISITOR_ID_PATTERN = /^[\w-]{1,64}$/

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Плоский объект из строк, чисел и флагов: чужие типы выбрасываем, длинные строки режем. */
function pickFlat(value: unknown): AnalyticsPayload {
  const result: AnalyticsPayload = {}
  if (!isRecord(value)) return result

  for (const [rawKey, item] of Object.entries(value).slice(0, MAX_KEYS)) {
    const key = rawKey.slice(0, MAX_ANALYTICS_STRING)
    if (typeof item === 'string') result[key] = item.slice(0, MAX_ANALYTICS_STRING)
    else if (typeof item === 'number' && Number.isFinite(item)) result[key] = item
    else if (typeof item === 'boolean') result[key] = item
  }
  return result
}

/** Тело запроса -> событие. `null`, если это не наше событие: тип неизвестен или нет `visitorId`. */
export function sanitizeEvent(body: unknown, now: number): AnalyticsEventInput | null {
  if (!isRecord(body) || !isAnalyticsEventType(body.type)) return null
  if (typeof body.visitorId !== 'string' || !VISITOR_ID_PATTERN.test(body.visitorId)) return null

  // часы клиента могут врать: время из будущего или слишком давнее заменяем на «сейчас»
  const sent = body.at
  const at = typeof sent === 'number' && sent <= now && sent >= now - MAX_EVENT_AGE_MS ? sent : now
  const flags = pickFlat(body.flags)

  return {
    type: body.type,
    payload: pickFlat(body.payload),
    at,
    visitorId: body.visitorId,
    flags: Object.fromEntries(Object.entries(flags).map(([name, value]) => [name, String(value)])),
  }
}
