import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type ThemeState = { mode: 'light' | 'dark' }

const getInitial = (): ThemeState => {
  try {
    // Check localStorage first
    const raw = localStorage.getItem('theme')
    if (raw === 'dark' || raw === 'light') {
      console.log('Theme from localStorage:', raw)
      return { mode: raw }
    }
    
    // Check system preference
    const prefers = typeof window !== 'undefined' && 
                    window.matchMedia && 
                    window.matchMedia('(prefers-color-scheme: dark)').matches
    
    const mode = prefers ? 'dark' : 'light'
    console.log('Theme from system preference:', mode)
    return { mode }
  } catch (err) {
    console.error('Theme initialization error:', err)
    return { mode: 'dark' } // Default to dark for this portfolio
  }
}

const initialState: ThemeState = getInitial()

const applyTheme = (mode: 'light' | 'dark') => {
  try {
    const root = document.documentElement
    
    // Remove both classes first to ensure clean state
    root.classList.remove('light', 'dark')
    
    // Add the appropriate class
    root.classList.add(mode)
    
    // Save to localStorage
    localStorage.setItem('theme', mode)
    
    console.log('Theme applied:', mode, 'Classes:', root.classList.toString())
  } catch (err) {
    console.error('Error applying theme:', err)
  }
}

applyTheme(initialState.mode)

const slice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setMode(state: ThemeState, action: PayloadAction<'light' | 'dark'>) {
      state.mode = action.payload
      applyTheme(action.payload)
    },
    toggle(state: ThemeState) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
      applyTheme(state.mode)
    },
  },
})

export const { setMode, toggle } = slice.actions
export default slice.reducer
