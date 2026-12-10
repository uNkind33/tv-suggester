import { DEFAULT_FLAGS, type FlagValues } from '@shared/flags'
import { create } from 'zustand'

interface FlagsState {
  /** Значения флагов; пока поток не подключился, действуют значения по умолчанию. */
  flags: FlagValues
}

export const useFlagsStore = create<FlagsState>(() => ({ flags: DEFAULT_FLAGS }))
