import { useCallback, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireAuth } from './auth/RequireAuth'
import { AppShell } from './components/AppShell'
import { ComingSoonScreen } from './screens/ComingSoonScreen'
import { ConnectGeminiScreen } from './screens/ConnectGeminiScreen'
import { HomeScreen } from './screens/HomeScreen'
import { GradeScreen } from './screens/images/GradeScreen'
import { ImagesScreen } from './screens/images/ImagesScreen'
import { TopicScreen } from './screens/images/TopicScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { SplashScreen } from './screens/SplashScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)
  const finishSplash = useCallback(() => setSplashDone(true), [])

  return (
    <>
      {!splashDone && <SplashScreen onDone={finishSplash} />}
      <Routes>
        {/* Public */}
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        <Route path="/welcome" element={<WelcomeScreen />} />

        {/* Signed-in only */}
        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/images" element={<ImagesScreen />} />
            <Route path="/images/:grade" element={<GradeScreen />} />
            <Route path="/images/:grade/:topicId/:imageId?" element={<TopicScreen />} />
            <Route path="/formulas" element={<ComingSoonScreen titleKey="nav.formulas" />} />
            <Route path="/teacher" element={<ComingSoonScreen titleKey="nav.teacher" />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/connect-gemini" element={<ConnectGeminiScreen />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
