import ThemeToggle from './ThemeToggle'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const NAV = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
  { path: '/achievements', label: 'Position of Responsibility' },
  { path: '/certifications', label: 'Certifications' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass-strong shadow-lg shadow-black/20' 
          : 'glass'
      }`}
    > 
      <div className="container mx-auto px-4">
        {/* Top row: Logo centered with theme toggle on right */}
        <div className="flex items-center justify-center py-4 relative">
          {/* Logo - Centered */}
          <NavLink 
            to="/" 
            className="font-display font-bold text-xl md:text-2xl text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 transition-all"
          >
            Harsh Ramchandani
          </NavLink>

          {/* Right side actions - Absolute positioned */}
          <div className="absolute right-0 flex items-center gap-3">
            <ThemeToggle />
            <button 
              className="md:hidden p-2 text-slate-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors" 
              aria-label="menu" 
              onClick={() => setOpen((s) => !s)}
            >
              {open ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Bottom row: Navigation links (desktop) */}
        <nav className="hidden md:flex gap-1 pb-3 border-t border-slate-200/50 dark:border-white/10 pt-3 items-center">
          {NAV.map((n) => (
            <NavLink 
              key={n.path} 
              to={n.path} 
              className={({ isActive }) => isActive ? 'nav-link font-semibold' : 'nav-link'}
              end={n.path === '/'}
            >
              {n.label}
            </NavLink>
          ))}
          <a 
            href="/Harsh_Ramchandani_Resume.pdf" 
            className="nav-link ml-auto"
          >
            📄 Resume
          </a>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-slate-200/50 dark:border-white/10"
        >
          <div className="flex flex-col py-4 space-y-2">
            {NAV.map((n) => (
              <NavLink 
                key={n.path} 
                to={n.path} 
                className={({ isActive }) => 
                  `py-3 px-4 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-white font-semibold' 
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`
                }
                onClick={() => setOpen(false)}
                end={n.path === '/'}
              >
                {n.label}
              </NavLink>
            ))}
            <a 
              href="/Harsh_Ramchandani_Resume.pdf" 
              className="py-3 px-4 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
            >
              Resume
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
