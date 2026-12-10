import type { AnalyticsEvent } from '@shared/analytics'

/** Пауза, после которой возвращение считаем новым визитом. */
const VISIT_GAP_MS = 30 * 60 * 1000

interface Visit {
  id: string
  visitorId: string
  startedAt: number
  events: AnalyticsEvent[]
}

/** События (по времени) -> визиты: у каждого браузера свои, новый начинается после паузы `VISIT_GAP_MS`. */
export function groupVisits(events: AnalyticsEvent[]): Visit[] {
  const visits: Visit[] = []
  const open = new Map<string, Visit>()

  for (const event of events) {
    const current = open.get(event.visitorId)
    const last = current?.events[current.events.length - 1]
    if (current && last && event.at - last.at <= VISIT_GAP_MS) {
      current.events.push(event)
      continue
    }
    const visit = { id: event.id, visitorId: event.visitorId, startedAt: event.at, events: [event] }
    open.set(event.visitorId, visit)
    visits.push(visit)
  }
  return visits
}
