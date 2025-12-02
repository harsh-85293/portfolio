import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../store/store'
import { toggle } from '../store/themeSlice'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle() {
  const mode = useSelector((s: RootState) => s.theme.mode)
  const dispatch = useDispatch()

  // Ensure DOM matches redux state on mount and when mode changes
  useEffect(() => {
    try {
      const root = document.documentElement
      
      // Remove both classes first
      root.classList.remove('light', 'dark')
      
      // Add the current mode
      root.classList.add(mode)
      
      console.log('ThemeToggle effect - Mode:', mode, 'Classes:', root.classList.toString())
    } catch (err) {
      console.error('Error in ThemeToggle effect:', err)
    }
  }, [mode])

  const handleToggle = () => {
    console.log('Toggle clicked, current mode:', mode)
    dispatch(toggle())
  }

  return (
    <button
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
      className="p-2.5 rounded-lg bg-slate-200/80 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-white/20 hover:border-indigo-500 dark:hover:border-indigo-400/50 transition-all hover:scale-105 active:scale-95"
      onClick={handleToggle}
    >
      {mode === 'dark' ? (
        <FiSun className="w-5 h-5" title="Switch to light mode" />
      ) : (
        <FiMoon className="w-5 h-5" title="Switch to dark mode" />
      )}
    </button>
  )
}
