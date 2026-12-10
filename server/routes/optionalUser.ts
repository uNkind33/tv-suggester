import type { RequestHandler, Response } from 'express'
import { getSessionUser } from '@/tasks/getSessionUser'
import { readToken } from './requireUser'

/** Как `requireUser`, но гостя не отсекает: кладёт в `res.locals` email или `null` и пускает дальше. */
export const optionalUser: RequestHandler = (req, res, next) => {
  res.locals.email = getSessionUser(readToken(req))?.email ?? null
  next()
}

/** Email пользователя запроса или `null`, если это гость; вызывать только за `optionalUser`. */
export const maybeEmailOf = (res: Response): string | null => res.locals.email as string | null
