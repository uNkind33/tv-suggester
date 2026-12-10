// Адаптер к роутеру (react-router): остальной код импортирует роутер и адреса страниц только отсюда.
export { HashRouter, Link, Navigate, Route, Routes } from 'react-router'// Сменим роутер — правим этот файл.


/** Адреса страниц: один раз, чтобы маршрут и ссылки на него не разошлись. */
export const HOME_PATH = '/'
export const LOGIN_PATH = '/login'
export const ANALYTICS_PATH = '/analytics'
