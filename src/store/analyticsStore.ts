import { ANONYMOUS_KEY, type AnalyticsUser, type UserHistory } from '@shared/analytics'
import type { ApiErrorCode } from '@shared/api'
import { create } from 'zustand'
import type { AsyncStatus } from './showsStore'

interface AnalyticsState {
  /** По кому есть аналитика; `null` — ещё не загружали. */
  users: AnalyticsUser[] | null
  usersStatus: AsyncStatus
  usersError: ApiErrorCode | null
  /** Чью историю смотрим: email или `anonymous`. */
  selectedKey: string
  /** История выбранного; пока грузится свежая, прежняя остаётся на экране. */
  history: UserHistory | null
  historyStatus: AsyncStatus
  historyError: ApiErrorCode | null
}

export const useAnalyticsStore = create<AnalyticsState>(() => ({
  users: null,
  usersStatus: 'idle',
  usersError: null,
  selectedKey: ANONYMOUS_KEY,
  history: null,
  historyStatus: 'idle',
  historyError: null,
}))
