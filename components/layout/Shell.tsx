import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <Sidebar />

      <div className="shell-main">
        <TopBar />
        <main className="shell-content">
          {children}
        </main>
      </div>

      <BottomNav />
    </div>
  )
}
