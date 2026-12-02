import { DEFAULT_FLAGS, type FlagName, type FlagValues } from '@shared/flags'

/** Значения флагов в памяти процесса. После перезапуска сервера возвращаются значения по умолчанию. */
const flags: FlagValues = { ...DEFAULT_FLAGS }

export const readFlags = (): FlagValues => ({ ...flags })

export const writeFlag = <N extends FlagName>(name: N, value: FlagValues[N]): void => {
  flags[name] = value
}
