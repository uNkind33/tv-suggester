// Контракт feature flags: какие флаги есть, какие у них значения и что включено по умолчанию.
// Новый флаг — одна строка здесь: backend и клиент подхватят его сами.

export const FEATURE_FLAGS = {
  /** Дизайн карточки сериала. */
  showCardDesign: { values: ['classic', 'neon'], default: 'classic' },
} as const

export type FlagName = keyof typeof FEATURE_FLAGS

export type FlagValues = { [N in FlagName]: (typeof FEATURE_FLAGS)[N]['values'][number] }

/** Значения по умолчанию собираются из описания выше: новый флаг не нужно заводить во втором месте. */
export const DEFAULT_FLAGS = Object.fromEntries(
  Object.entries(FEATURE_FLAGS).map(([name, flag]) => [name, flag.default]),
) as FlagValues

/** Имя события SSE, которым backend присылает актуальные флаги. */
export const FLAGS_EVENT = 'flags'
