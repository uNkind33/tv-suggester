import { Router } from 'express'
import { getUserHistory } from '@/tasks/getUserHistory'
import { listAnalyticsUsers } from '@/tasks/listAnalyticsUsers'
import { recordEvent } from '@/tasks/recordEvent'
import { maybeEmailOf, optionalUser } from './optionalUser'
import { sendError } from './sendError'

/**
 * POST /api/analytics/events — записать событие (гость или вошедший, определяем по токену).
 * GET /api/analytics/users — по кому есть аналитика (первой группа анонимов).
 * GET /api/analytics/users/:key — история действий: email или `anonymous`.
 * Читать может любой: страница аналитики открыта всем.
 */
export const analyticsRouter = Router()

analyticsRouter.post('/events', optionalUser, (req, res) => {
  const result = recordEvent(maybeEmailOf(res), req.body)
  if (result.error) return sendError(res, result.error)
  res.status(204).end()
})

analyticsRouter.get('/users', (_req, res) => {
  res.json(listAnalyticsUsers())
})

analyticsRouter.get('/users/:key', (req, res) => {
  const result = getUserHistory(req.params.key)
  if (result.error) return sendError(res, result.error)
  res.json({ user: result.user, events: result.events })
})
