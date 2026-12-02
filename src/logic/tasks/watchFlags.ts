import { DEFAULT_FLAGS, FEATURE_FLAGS, type FlagName, type FlagValues } from '@shared/flags'
import { subscribeFlags } from '@/api/flags'
import { useFlagsStore } from '@/store/flagsStore'

const FLAG_NAMES = Object.keys(FEATURE_FLAGS) as FlagName[]

/** Значение флага из присланного: допустимое берём, любое другое заменяем значением по умолчанию. */
function pickValue<N extends FlagName>(name: N, value: unknown): FlagValues[N] {
  const allowed: readonly unknown[] = FEATURE_FLAGS[name].values
  return allowed.includes(value) ? (value as FlagValues[N]) : DEFAULT_FLAGS[name]
}

/** Сервер мог прислать не то (старая версия, мусор): неизвестное или недопустимое значение заменяем на значение по умолчанию. */
function normalizeFlags(data: unknown): FlagValues {
  const received = typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : {}
  return Object.fromEntries(FLAG_NAMES.map((name) => [name, pickValue(name, received[name])])) as FlagValues
}

/** Следить за флагами: каждое присланное значение попадает в store, экран перерисуется сам. Возвращает отписку. */
export const watchFlags = (): (() => void) =>
  subscribeFlags((data) => useFlagsStore.setState({ flags: normalizeFlags(data) }))
