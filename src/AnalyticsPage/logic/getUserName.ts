import { ANONYMOUS_KEY } from '@shared/analytics'

/** Как назвать группу в списке и заголовке: гости собраны в одну группу. */
export const getUserName = (key: string): string => (key === ANONYMOUS_KEY ? 'Anonymous (guests)' : key)
