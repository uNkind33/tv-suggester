import type { FlagValues } from '@shared/flags'
import { readFlags } from '@/storage/flags'

export const getFlags = (): FlagValues => readFlags()
