import { randomUUID } from 'node:crypto'
import { ANONYMOUS_KEY } from '@shared/analytics'
import type { ErrorCode } from '@shared/api'
import { sanitizeEvent } from '@/lib/sanitizeEvent'
import { appendEvent, countEvents, dropOldestEvent } from '@/storage/analytics'

/** Больше событий одной группы не помним: самые старые вытесняются, память не растёт бесконечно. */
const MAX_EVENTS_PER_USER = 1000

export type RecordEventResult = { error: null } | { error: ErrorCode }

/** Записать событие. `email` — кто вошёл по токену запроса; `null` — гость, событие уходит в группу анонимов. */
export function recordEvent(email: string | null, body: unknown): RecordEventResult {
  const now = Date.now()
  const input = sanitizeEvent(body, now)
  if (!input) return { error: 'bad-request' }

  const key = email ?? ANONYMOUS_KEY
  if (countEvents(key) >= MAX_EVENTS_PER_USER) dropOldestEvent(key)
  appendEvent(key, { ...input, id: randomUUID(), email })
  return { error: null }
}
