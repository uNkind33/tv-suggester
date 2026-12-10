import type { PageName } from '@shared/analytics'
import { useEffect, useRef } from 'react'
import { trackEvent } from '@/tasks/trackEvent'

/** «Страница открыта»: одно событие на показ страницы (StrictMode в dev монтирует дважды, `ref` не даёт задвоить). */
export function usePageView(page: PageName): void {
  const isSent = useRef(false)

  useEffect(() => {
    if (isSent.current) return
    isSent.current = true
    trackEvent('page_view', { page })
  }, [page])
}
