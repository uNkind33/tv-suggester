import { ANONYMOUS_KEY, type AnalyticsUser } from '@shared/analytics'
import { formatDateTime } from '@/AnalyticsPage/logic/formatTime'
import { getAnalyticsErrorText } from '@/AnalyticsPage/logic/getAnalyticsErrorText'
import { getUserName } from '@/AnalyticsPage/logic/getUserName'
import { loadAnalyticsUsers } from '@/AnalyticsPage/logic/tasks/loadAnalyticsUsers'
import { selectAnalyticsUser } from '@/AnalyticsPage/logic/tasks/selectAnalyticsUser'
import { useAnalyticsStore } from '@/store/analyticsStore'

const getMeta = ({ eventsCount, lastEventAt }: AnalyticsUser): string =>
  lastEventAt === null ? 'No actions yet' : `${eventsCount} actions · ${formatDateTime(lastEventAt)}`

export function usePresenter() {
  const users = useAnalyticsStore((state) => state.users)
  const status = useAnalyticsStore((state) => state.usersStatus)
  const error = useAnalyticsStore((state) => state.usersError)
  const selectedKey = useAnalyticsStore((state) => state.selectedKey)

  const view = status === 'error' ? 'error' : users === null ? 'skeleton' : 'list'

  return {
    view,
    errorText: error ? getAnalyticsErrorText(error) : '',
    retry: () => void loadAnalyticsUsers(),
    rows: (users ?? []).map((user) => ({
      key: user.key,
      name: getUserName(user.key),
      initial: user.key === ANONYMOUS_KEY ? '?' : user.key[0].toUpperCase(),
      meta: getMeta(user),
      isSelected: user.key === selectedKey,
      isAnonymous: user.key === ANONYMOUS_KEY,
      onSelect: () => void selectAnalyticsUser(user.key),
    })),
  }
}
