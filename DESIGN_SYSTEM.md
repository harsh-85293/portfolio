# Portfolio Design System

## 🎨 Color Palette

### Primary Colors
- **Indigo**: `#6366f1` - Primary brand color
- **Purple**: `#a855f7` - Accent color
- **Cyan**: `#06b6d4` - Highlight color

### Background Gradients
- **Main Background**: `linear-gradient(135deg, #0f172a 0%, #1e1b4b 25%, #312e81 50%, #1e1b4b 75%, #0f172a 100%)`
- **Navy Base**: `#0f172a` (slate-900)
- **Indigo Dark**: `#1e1b4b` (indigo-950)
- **Purple Dark**: `#312e81` (purple-900)

### Text Colors
- **Primary Text**: `#e2e8f0` (slate-200)
- **Secondary Text**: `#cbd5e1` (slate-300)
- **Muted Text**: `#94a3b8` (slate-400)
- **White**: `#ffffff`

## 🔤 Typography

### Font Families
- **Display/Headings**: `'Sora', 'Inter', sans-serif`
- **Body**: `'Inter', sans-serif`

### Font Sizes
- **Hero Title**: `text-6xl md:text-7xl lg:text-8xl` (96px on large screens)
- **Section Titles**: `text-3xl md:text-4xl` (36-48px)
- **Subtitle**: `text-xl md:text-2xl` (20-24px)
- **Body**: `text-base` (16px)
- **Small**: `text-sm` (14px)

### Font Weights
- **Bold**: `font-bold` (700)
- **Semibold**: `font-semibold` (600)
- **Medium**: `font-medium` (500)
- **Regular**: `font-normal` (400)

## 🎭 Design Elements

### Glassmorphism
```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.glass-strong {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

### Gradients
- **Text Gradient**: `from-indigo-400 via-purple-400 to-pink-400`
- **Primary Text Gradient**: `from-white via-indigo-200 to-purple-200`
- **Button Gradient**: `from-indigo-600 to-purple-600`

### Shadows
- **Glow Effect**: `0 0 30px rgba(99, 102, 241, 0.3)`
- **Card Shadow**: `0 8px 32px rgba(0, 0, 0, 0.3)`
- **Hover Shadow**: `0 20px 60px rgba(99, 102, 241, 0.4)`

### Border Radius
- **Small**: `rounded-lg` (8px)
- **Medium**: `rounded-xl` (12px)
- **Large**: `rounded-2xl` (16px)
- **Extra Large**: `rounded-3xl` (24px)
- **Full**: `rounded-full` (9999px)

## 🎬 Animations

### Keyframes
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes glow {
  0% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
  100% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
```

### Animation Classes
- `animate-float` - Floating effect (6s)
- `animate-glow` - Glowing effect (2s)
- `animate-pulse` - Pulsing effect
- `animate-ping` - Ping effect for badges

### Transitions
- **Default**: `transition-all duration-300`
- **Fast**: `transition-all duration-200`
- **Slow**: `transition-all duration-500`
- **Transform**: `transform hover:scale-105`

## 🔘 Components

### Buttons
```tsx
// Primary Button
<button className="btn btn-primary">
  Primary Action
</button>

// Ghost Button
<button className="btn btn-ghost">
  Secondary Action
</button>

// Outline Button
<button className="btn btn-outline">
  Tertiary Action
</button>
```

### Cards
```tsx
<div className="card">
  Card content with glassmorphism
</div>
```

### Chips/Badges
```tsx
<span className="chip">
  Badge Text
</span>
```

### Navigation Links
```tsx
<NavLink className="nav-link">
  Link Text
</NavLink>
```

## 📐 Layout

### Container
- Max width: `1100px`
- Padding: `1rem` (16px)
- Centered: `mx-auto`

### Spacing
- **Section Padding**: `py-20 md:py-32`
- **Element Gap**: `gap-4` (16px) to `gap-16` (64px)
- **Margin Top**: `mt-6` to `mt-12`

### Grid
- **Two Column**: `grid md:grid-cols-2 gap-12`
- **Three Column**: `grid md:grid-cols-3 gap-8`

## 🎯 Interactive States

### Hover Effects
- **Scale**: `hover:scale-105`
- **Translate**: `hover:translate-y-[-8px]`
- **Glow**: `hover:shadow-xl hover:shadow-indigo-500/60`
- **Border**: `hover:border-indigo-400/50`

### Focus States
- **Outline**: `focus-visible:outline-2 focus-visible:outline-indigo-500`
- **Ring**: `focus:ring-2 focus:ring-blue-500`

### Active States
- **Scale**: `active:scale-95`
- **Opacity**: `active:opacity-80`

## 🌟 Special Effects

### Glow Text
```css
.glow-text {
  text-shadow: 0 0 20px rgba(99, 102, 241, 0.5), 
               0 0 40px rgba(99, 102, 241, 0.3);
}
```

### Glow Box
```css
.glow-box {
  box-shadow: 0 0 30px rgba(99, 102, 241, 0.3), 
              0 0 60px rgba(99, 102, 241, 0.1);
}
```

### Gradient Text
```tsx
<h1 className="text-gradient-primary">
  Gradient Text
</h1>
```

## 📱 Responsive Breakpoints

- **Mobile**: `< 768px`
- **Tablet**: `768px - 1024px` (md:)
- **Desktop**: `> 1024px` (lg:)
- **Large Desktop**: `> 1280px` (xl:)

## ✨ Best Practices

1. **Always use glassmorphism** for overlays and cards
2. **Maintain consistent spacing** using Tailwind's spacing scale
3. **Use gradient text** for important headings
4. **Add hover effects** to all interactive elements
5. **Include smooth transitions** (300ms default)
6. **Use glow effects** sparingly for emphasis
7. **Maintain high contrast** for accessibility
8. **Test on dark backgrounds** as primary theme
9. **Use motion** to guide user attention
10. **Keep animations subtle** and purposeful
