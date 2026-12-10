import { ANONYMOUS_KEY, EVENT_CATEGORIES, EVENT_CATEGORY, type EventCategory } from '@shared/analytics'
import { useState } from 'react'
import { formatClock, formatDateTime } from '@/AnalyticsPage/logic/formatTime'
import { getAnalyticsErrorText } from '@/AnalyticsPage/logic/getAnalyticsErrorText'
import { getUserName } from '@/AnalyticsPage/logic/getUserName'
import { loadUserHistory } from '@/AnalyticsPage/logic/tasks/loadUserHistory'
import { useAnalyticsStore } from '@/store/analyticsStore'
import { getEventView } from './getEventView'
import { getSummary } from './getSummary'
import { groupVisits } from './groupVisits'

export type CategoryFilter = EventCategory | 'all'

export interface FilterChip {
  value: CategoryFilter
  label: string
  count: number
  isActive: boolean
  onSelect: () => void
}

export function usePresenter() {
  const history = useAnalyticsStore((state) => state.history)
  const status = useAnalyticsStore((state) => state.historyStatus)
  const error = useAnalyticsStore((state) => state.historyError)
  const selectedKey = useAnalyticsStore((state) => state.selectedKey)
  const [category, setCategory] = useState<CategoryFilter>('all')

  const events = history?.events ?? []
  const allVisits = groupVisits(events)
  const shown = category === 'all' ? events : events.filter((event) => EVENT_CATEGORY[event.type] === category)
  const visits = category === 'all' ? allVisits : groupVisits(shown)
  const isGuests = selectedKey === ANONYMOUS_KEY
  const name = getUserName(selectedKey)
  const view = status === 'error' ? 'error' : history === null ? 'skeleton' : events.length === 0 ? 'empty' : 'timeline'

  const filters: FilterChip[] = (['all', ...EVENT_CATEGORIES] as const).map((value) => ({
    value,
    label: value,
    count: value === 'all' ? events.length : events.filter((event) => EVENT_CATEGORY[event.type] === value).length,
    isActive: value === category,
    onSelect: () => setCategory(value),
  }))

  return {
    view,
    title: name,
    emptyText: `Nothing has been recorded for ${name} so far.`,
    ariaLabel: `History of ${name}`,
    errorText: error ? getAnalyticsErrorText(error) : '',
    retry: () => void loadUserHistory(),
    stats: getSummary(events, allVisits.length),
    filters,
    visits: visits.map((visit) => ({
      id: visit.id,
      title: formatDateTime(visit.startedAt),
      meta: `${isGuests ? 'guest' : 'browser'} #${visit.visitorId.slice(0, 6)} · ${visit.events.length} actions`,
      items: visit.events.map((event) => ({ id: event.id, time: formatClock(event.at), ...getEventView(event) })),
    })),
  }
}
