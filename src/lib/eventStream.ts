/** Первая пауза перед пересозданием соединения, которое браузер закрыл насовсем (например, сервер ответил 5xx). */
export const RECONNECT_MS = 3_000
/** Соединение считаем здоровым, если после первого сообщения оно продержалось столько: только тогда счётчик неудач обнуляется. */
export const STABLE_MS = 10_000
/** Пауза растёт вдвое после каждой неудачи, но не дольше этого. */
export const MAX_RECONNECT_MS = 60_000

/**
 * Обёртка над EventSource (SSE). Подписка на одно именованное событие, возвращает функцию отписки.
 * Обрыв сети браузер переживает сам. Если он сдался (соединение закрыто), мы пересоздаём его через паузу,
 * которая растёт с каждой неудачей и сбрасывается, когда соединение продержалось STABLE_MS после сообщения: сервер снова пришлёт снимок,
 * так что пропущенные изменения не теряются, а недоступный сервер не заваливают запросами.
 */
export function subscribeToStream<T>(
  url: string,
  event: string,
  onMessage: (data: T) => void,
): () => void {
  let source: EventSource | null = null
  let timer: number | undefined
  let stableTimer: number | undefined
  let failures = 0
  let stopped = false

  const connect = () => {
    if (stopped) return
    const current = new EventSource(url)
    source = current

    current.addEventListener(event, (message) => {
      // сервер, который шлёт снимок и сразу закрывает соединение, здоровым не считается
      stableTimer ??= window.setTimeout(() => (failures = 0), STABLE_MS)
      try {
        onMessage(JSON.parse((message as MessageEvent<string>).data) as T)
      } catch {
        // битое сообщение пропускаем: ждём следующее
      }
    })

    current.onerror = () => {
      if (stopped || current.readyState !== EventSource.CLOSED) return
      window.clearTimeout(stableTimer)
      stableTimer = undefined
      const delay = Math.min(RECONNECT_MS * 2 ** failures, MAX_RECONNECT_MS)
      failures += 1
      timer = window.setTimeout(connect, delay)
    }
  }
  connect()

  return () => {
    stopped = true
    window.clearTimeout(timer)
    window.clearTimeout(stableTimer)
    source?.close()
  }
}
