import { useCallback, useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireAuth } from './auth/RequireAuth'
import { useAuth } from './auth/useAuth'
import { startProgressSync } from './lib/progressSync'
import { AppShell } from './components/AppShell'
import { ConnectGeminiScreen } from './screens/ConnectGeminiScreen'
import { FavoritesScreen } from './screens/formulas/FavoritesScreen'
import { FormulaScreen } from './screens/formulas/FormulaScreen'
import { FormulasScreen } from './screens/formulas/FormulasScreen'
import { FormulaTopicScreen } from './screens/formulas/FormulaTopicScreen'
import { HomeScreen } from './screens/HomeScreen'
import { GradeScreen } from './screens/images/GradeScreen'
import { ImagesScreen } from './screens/images/ImagesScreen'
import { AnimationsScreen } from './screens/images/AnimationsScreen'
import { CareersScreen } from './screens/CareersScreen'
import { TopicScreen } from './screens/images/TopicScreen'
import { PlansScreen } from './screens/PlansScreen'
import { PrivacyScreen } from './screens/PrivacyScreen'
import { SafetyScreen } from './screens/SafetyScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { SplashScreen } from './screens/SplashScreen'
import { TeacherScreen } from './screens/TeacherScreen'
import { CalculatorScreen } from './screens/tools/CalculatorScreen'
import { ConverterScreen } from './screens/tools/ConverterScreen'
import { DictionaryScreen } from './screens/tools/DictionaryScreen'
import { ToolsScreen } from './screens/tools/ToolsScreen'
import { WelcomeScreen } from './screens/WelcomeScreen'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)
  const finishSplash = useCallback(() => setSplashDone(true), [])
  const { user } = useAuth()
  const userId = user?.id

  // Sync favorites/progress with the student's account while signed in
  useEffect(() => (userId ? startProgressSync() : undefined), [userId])

  return (
    <>
      {!splashDone && <SplashScreen onDone={finishSplash} />}
      <Routes>
        {/* Public */}
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/safety" element={<SafetyScreen />} />
        <Route path="/privacy" element={<PrivacyScreen />} />

        {/* Signed-in only */}
        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/images" element={<ImagesScreen />} />
            <Route path="/images/:grade" element={<GradeScreen />} />
            <Route
              path="/images/:grade/animations/:lessonId/:animationId?"
              element={<AnimationsScreen />}
            />
            <Route path="/images/:grade/:topicId/:imageId?" element={<TopicScreen />} />
            <Route path="/careers/:animationId?" element={<CareersScreen />} />
            <Route path="/formulas" element={<FormulasScreen />} />
            <Route path="/formulas/favorites" element={<FavoritesScreen />} />
            <Route path="/formulas/:topicId" element={<FormulaTopicScreen />} />
            <Route path="/formulas/:topicId/:formulaId" element={<FormulaScreen />} />
            <Route path="/tools" element={<ToolsScreen />} />
            <Route path="/tools/converter" element={<ConverterScreen />} />
            <Route path="/tools/calculator" element={<CalculatorScreen />} />
            <Route path="/tools/dictionary" element={<DictionaryScreen />} />
            <Route path="/teacher" element={<TeacherScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/connect-gemini" element={<ConnectGeminiScreen />} />
            <Route path="/plans" element={<PlansScreen />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
