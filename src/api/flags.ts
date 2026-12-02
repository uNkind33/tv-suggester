import { FLAGS_EVENT } from '@shared/flags'
import { subscribeToStream } from '@/lib/eventStream'
import { API_URL } from './httpClient'

/** Поток флагов с backend: снимок при подключении и новое значение при каждой смене. Содержимое не проверено. Возвращает отписку. */
export const subscribeFlags = (onFlags: (data: unknown) => void): (() => void) =>
  subscribeToStream<unknown>(`${API_URL}/api/flags/stream`, FLAGS_EVENT, onFlags)
