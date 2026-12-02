import { FLAGS_EVENT } from '@shared/flags'
import { Router } from 'express'
import { openStream } from '@/lib/sseHub'
import { getFlags } from '@/tasks/getFlags'
import { setFlag } from '@/tasks/setFlag'
import { sendError } from './sendError'

/**
 * GET /api/flags — текущие значения.
 * GET /api/flags/set?name=showCardDesign&value=neon — сменить флаг (удобно прямо из адресной строки).
 * GET /api/flags/stream — SSE: снимок при подключении и новое событие при каждой смене.
 */
export const flagsRouter = Router()

flagsRouter.get('/', (_req, res) => {
  res.json(getFlags())
})

flagsRouter.get('/set', (req, res) => {
  const { name, value } = req.query

  const result = setFlag(typeof name === 'string' ? name : '', typeof value === 'string' ? value : '')
  if (result.error) return sendError(res, result.error)
  res.json(result.flags)
})

flagsRouter.get('/stream', (_req, res) => {
  openStream(res, FLAGS_EVENT, getFlags())
})
