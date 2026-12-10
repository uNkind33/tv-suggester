import { FLAGS_EVENT, isFlagName, isFlagValue, type FlagValues } from '@shared/flags'
import type { ErrorCode } from '@shared/api'
import { broadcast } from '@/lib/sseHub'
import { readFlags, writeFlag } from '@/storage/flags'

export type SetFlagResult = { error: null; flags: FlagValues } | { error: ErrorCode }

/** Меняет значение флага и сразу сообщает об этом всем подключённым клиентам. */
export function setFlag(name: string, value: string): SetFlagResult {
  if (!isFlagName(name)) return { error: 'not-found' }

  if (!isFlagValue(name, value)) return { error: 'bad-request' }

  writeFlag(name, value)
  const flags = readFlags()
  broadcast(FLAGS_EVENT, flags)
  return { error: null, flags }
}
