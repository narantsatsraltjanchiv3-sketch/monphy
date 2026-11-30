import { useCallback, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { ComingSoonScreen } from './screens/ComingSoonScreen'
import { HomeScreen } from './screens/HomeScreen'
import { SplashScreen } from './screens/SplashScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)
  const finishSplash = useCallback(() => setSplashDone(true), [])

  return (
    <>
      {!splashDone && <SplashScreen onDone={finishSplash} />}
      <Routes>
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route element={<AppShell />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/images" element={<ComingSoonScreen titleKey="nav.images" />} />
          <Route path="/formulas" element={<ComingSoonScreen titleKey="nav.formulas" />} />
          <Route path="/teacher" element={<ComingSoonScreen titleKey="nav.teacher" />} />
          <Route path="/settings" element={<ComingSoonScreen titleKey="nav.settings" />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
