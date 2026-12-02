import type { Response } from 'express'

/** Раз в столько присылаем пустой комментарий: прокси и браузер не закрывают молчащее соединение. */
export const HEARTBEAT_MS = 25_000

/** Открытые SSE-соединения процесса. Обёртка над HTTP-ответом: tasks про Express не знают. */
const clients = new Set<Response>()

const format = (event: string, data: unknown): string =>
  `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`

/** Писать можно только в живое соединение: полуоткрытый сокет без `close` убираем сразу, а не копим. */
function write(res: Response, text: string): void {
  if (res.writableEnded || res.destroyed) {
    clients.delete(res)
    return
  }
  res.write(text)
}

/** Принять соединение и сразу прислать `initial`: клиенту не нужен отдельный запрос за снимком. */
export function openStream(res: Response, event: string, initial: unknown): void {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  })
  res.flushHeaders()
  res.write(format(event, initial))

  clients.add(res)
  const heartbeat = setInterval(() => write(res, ': ping\n\n'), HEARTBEAT_MS)
  const cleanup = () => {
    clearInterval(heartbeat)
    clients.delete(res)
  }
  res.on('close', cleanup)
  res.on('error', cleanup)
}

/** Отправить событие всем, кто сейчас подключён. */
export function broadcast(event: string, data: unknown): void {
  const message = format(event, data)
  for (const res of clients) write(res, message)
}
