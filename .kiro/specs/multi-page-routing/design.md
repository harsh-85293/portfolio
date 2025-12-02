# Design Document

## Overview

This design transforms the single-page portfolio application into a multi-page application using React Router. The current implementation uses anchor links (#home, #about, etc.) for navigation within a single page. The new design will create separate routes and page components for each section while maintaining the existing component logic and styling.

## Architecture

### Routing Strategy

The application will use React Router v6 (already installed as a dependency) with the following route structure:

```
/ (root)           → Home page (Hero component)
/about             → About page
/projects          → Projects page
/skills            → Skills page
/achievements      → Achievements page
/contact           → Contact page
/* (catch-all)     → 404 Not Found page
```

### Component Hierarchy

```
App (Router Provider)
└── Routes
    └── Route (Layout wrapper)
        ├── Route path="/" → HomePage
        ├── Route path="/about" → AboutPage
        ├── Route path="/projects" → ProjectsPage
        ├── Route path="/skills" → SkillsPage
        ├── Route path="/achievements" → AchievementsPage
        ├── Route path="/contact" → ContactPage
        └── Route path="*" → NotFoundPage

Layout Component
├── Navbar
├── Outlet (renders child routes)
├── Footer
└── BackToTop
```

## Components and Interfaces

### 1. Router Setup (main.tsx)

Update the main entry point to wrap the App component with BrowserRouter:

```typescript
import { BrowserRouter } from 'react-router-dom'

// Wrap App with BrowserRouter
<BrowserRouter>
  <App />
</BrowserRouter>
```

### 2. App Component Refactor (App.tsx)

Transform App.tsx from rendering all components to defining routes:

```typescript
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
// ... other page imports

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="skills" element={<SkillsPage />} />
        <Route path="achievements" element={<AchievementsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
```

### 3. Layout Component (new)

Create a new Layout component that wraps all pages with common elements:

```typescript
// src/components/Layout.tsx
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import BackToTop from './BackToTop'

export default function Layout() {
  return (
    <div id="top" className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="px-4">
        <Outlet /> {/* Child routes render here */}
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
```

### 4. Page Components (new directory: src/pages/)

Create individual page components that wrap the existing section components:

```typescript
// src/pages/HomePage.tsx
import Hero from '../components/Hero'

export default function HomePage() {
  return <Hero />
}

// src/pages/AboutPage.tsx
import About from '../components/About'

export default function AboutPage() {
  return <About />
}

// Similar pattern for Projects, Skills, Achievements, Contact
```

### 5. Navbar Component Updates

Update the Navbar to use React Router's Link/NavLink components instead of anchor tags:

```typescript
import { NavLink } from 'react-router-dom'

const NAV = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
  { path: '/achievements', label: 'Achievements' },
  { path: '/contact', label: 'Contact' },
]

// Replace <a href={`#${n.id}`}> with:
<NavLink 
  to={n.path} 
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  {n.label}
</NavLink>
```

### 6. NotFound Component (new)

Create a 404 error page:

```typescript
// src/pages/NotFoundPage.tsx
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container mx-auto py-20 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-8">Page not found</p>
      <Link to="/" className="btn btn-primary">
        Go back home
      </Link>
    </div>
  )
}
```

### 7. BackToTop Component Updates

The BackToTop component may need adjustment since it currently scrolls to #top. With routing, we should scroll to top on route changes:

```typescript
// Add scroll restoration in Layout or App
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  
  return null
}
```

## Data Models

No new data models are required. The existing component props and state management remain unchanged.

## Error Handling

### Route Not Found
- Catch-all route (`path="*"`) handles undefined routes
- Displays NotFoundPage component with navigation back to home

### Navigation Errors
- React Router handles navigation errors internally
- Invalid paths automatically redirect to 404 page

## Testing Strategy

### Manual Testing Checklist
1. Verify each route renders the correct page component
2. Test navigation between all pages using navbar links
3. Verify browser back/forward buttons work correctly
4. Test direct URL entry for each route
5. Verify 404 page displays for invalid routes
6. Test mobile menu navigation and route changes
7. Verify active link highlighting in navbar
8. Test scroll-to-top behavior on route changes
9. Verify theme persistence across page navigation
10. Test Resume link functionality on all pages

### Browser Testing
- Test in Chrome, Firefox, Safari, Edge
- Verify responsive behavior on mobile devices
- Test deep linking (sharing specific page URLs)

## Migration Considerations

### Existing Component Compatibility
- All existing components (Hero, About, Projects, etc.) remain unchanged
- No modifications needed to component logic or styling
- Components are simply wrapped in page components

### CSS and Styling
- All existing Tailwind classes and custom CSS remain functional
- No styling changes required for the routing implementation
- Active link styling can be added via NavLink's isActive prop

### State Management
- Redux store remains unchanged
- Theme state persists across route changes
- No additional state management needed for routing

### SEO Considerations
- Each page can have unique meta tags (future enhancement)
- Clean URLs improve SEO compared to hash-based navigation
- Consider adding React Helmet for dynamic meta tags (optional)

## Performance Considerations

### Code Splitting (Future Enhancement)
- React Router supports lazy loading with React.lazy()
- Can be implemented later if bundle size becomes a concern
- Current implementation loads all pages upfront (acceptable for portfolio size)

### Scroll Behavior
- Implement scroll restoration to top on route change
- Preserve BackToTop button functionality
- Smooth scrolling maintained within pages

## Implementation Notes

1. The existing components directory structure remains unchanged
2. New pages directory contains thin wrapper components
3. Layout component provides consistent structure
4. Navbar updated to use React Router navigation
5. All existing functionality (theme toggle, mobile menu, etc.) preserved
6. No breaking changes to existing component APIs
