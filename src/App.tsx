import Toast from '@/components/Toast/Toast'
import { ANALYTICS_PATH, HOME_PATH, LOGIN_PATH, Route, Routes } from '@/lib/locations'
import AnalyticsPage from './AnalyticsPage/AnalyticsPage'
import LoginPage from './LoginPage/LoginPage'
import ShowsExplorer from './ShowsExplorer/ShowsExplorer'
import { usePresenter } from './logic/usePresenter'

export default function App() {
  const { isReady } = usePresenter()

  return (
    <>
      {isReady && (
        <Routes>
          <Route path={HOME_PATH} element={<ShowsExplorer />} />
          <Route path={LOGIN_PATH} element={<LoginPage />} />
          <Route path={ANALYTICS_PATH} element={<AnalyticsPage />} />
        </Routes>
      )}
      <Toast />
    </>
  )
}
