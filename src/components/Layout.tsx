import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import BackToTop from './BackToTop'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return (
    <div id="top" className="min-h-screen text-slate-900 dark:text-slate-100 flex flex-col relative overflow-hidden">
      {/* Animated gradient background - theme aware */}
      <div className="fixed inset-0 -z-10">
        {/* Light theme background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-200/30 dark:from-indigo-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-200/30 dark:from-purple-900/20 via-transparent to-transparent"></div>
      </div>

      <ScrollToTop />
      <Navbar />
      <main className="px-4 flex-1 relative z-10">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
