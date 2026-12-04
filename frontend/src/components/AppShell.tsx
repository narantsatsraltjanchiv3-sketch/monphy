import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'
import { OfflineBanner } from './OfflineBanner'
import { TopBar } from './TopBar'

/** Layout for signed-in screens: top bar, page content, bottom navigation. */
export function AppShell() {
  return (
    <div className="min-h-svh bg-surface">
      <TopBar />
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
        <OfflineBanner />
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
