// Контракт feature flags: какие флаги есть, какие у них значения и что включено по умолчанию.
// Новый флаг — одна строка здесь: backend и клиент подхватят его сами.

export const FEATURE_FLAGS = {
  /** Дизайн карточки сериала. */
  showCardDesign: { values: ['classic', 'neon'], default: 'classic' },
} as const

export type FlagName = keyof typeof FEATURE_FLAGS

export type FlagValues = { [N in FlagName]: (typeof FEATURE_FLAGS)[N]['values'][number] }

/** Имя из внешнего мира (URL, ответ сервера): `constructor` или `__proto__` флагами не считаем. */
export const isFlagName = (name: string): name is FlagName => Object.hasOwn(FEATURE_FLAGS, name)

/** Допустимо ли значение для флага: правило контракта живёт здесь, а не в клиенте и сервере по отдельности. */
export function isFlagValue<N extends FlagName>(name: N, value: unknown): value is FlagValues[N] {
  const allowed: readonly unknown[] = FEATURE_FLAGS[name].values
  return allowed.includes(value)
}

/** Присланное (старая версия сервера, мусор) → полный набор флагов: недопустимое значение заменяем значением по умолчанию. */
export function parseFlags(data: unknown): FlagValues {
  const received = typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : {}
  return Object.fromEntries(
    (Object.keys(FEATURE_FLAGS) as FlagName[]).map((name) => [
      name,
      isFlagValue(name, received[name]) ? received[name] : FEATURE_FLAGS[name].default,
    ]),
  ) as FlagValues
}

/** Значения по умолчанию собираются из описания выше: новый флаг не нужно заводить во втором месте. */
export const DEFAULT_FLAGS = Object.fromEntries(
  Object.entries(FEATURE_FLAGS).map(([name, flag]) => [name, flag.default]),
) as FlagValues

/** Имя события SSE, которым backend присылает актуальные флаги. */
export const FLAGS_EVENT = 'flags'
