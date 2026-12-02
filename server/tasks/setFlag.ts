import { FEATURE_FLAGS, FLAGS_EVENT, type FlagName, type FlagValues } from '@shared/flags'
import type { ErrorCode } from '@shared/api'
import { broadcast } from '@/lib/sseHub'
import { readFlags, writeFlag } from '@/storage/flags'

export type SetFlagResult = { error: null; flags: FlagValues } | { error: ErrorCode }

// имя приходит из URL: `constructor` или `__proto__` флагами не считаем
const isFlagName = (name: string): name is FlagName => Object.hasOwn(FEATURE_FLAGS, name)

/** Меняет значение флага и сразу сообщает об этом всем подключённым клиентам. */
export function setFlag(name: string, value: string): SetFlagResult {
  if (!isFlagName(name)) return { error: 'not-found' }

  const allowed: readonly string[] = FEATURE_FLAGS[name].values
  if (!allowed.includes(value)) return { error: 'bad-request' }

  writeFlag(name, value as FlagValues[typeof name])
  const flags = readFlags()
  broadcast(FLAGS_EVENT, flags)
  return { error: null, flags }
}
