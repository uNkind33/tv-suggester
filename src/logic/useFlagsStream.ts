import { useEffect } from 'react'
import { watchFlags } from './tasks/watchFlags'

/** Подписка на флаги живёт столько же, сколько приложение: событие «приложение запущено», а не реакция на store. */
export function useFlagsStream(): void {
  useEffect(() => watchFlags(), [])
}
