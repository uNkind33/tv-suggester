import { parseFlags } from '@shared/flags'
import { subscribeFlags } from '@/api/flags'
import { useFlagsStore } from '@/store/flagsStore'

/** Следить за флагами: каждое присланное значение попадает в store, экран перерисуется сам. Возвращает отписку. */
export const watchFlags = (): (() => void) =>
  subscribeFlags((data) => useFlagsStore.setState({ flags: parseFlags(data) }))
