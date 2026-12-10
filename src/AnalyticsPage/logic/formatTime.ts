const DATE_TIME = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const CLOCK = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

/** `10 Dec, 14:02` — когда это было. */
export const formatDateTime = (ms: number): string => DATE_TIME.format(ms)

/** `14:02:31` — время действия внутри визита. */
export const formatClock = (ms: number): string => CLOCK.format(ms)
