export default function Footer(){
  return (
    <footer className="mt-auto py-8 glass border-t border-slate-200/50 dark:border-white/10 relative z-10">
      <div className="container mx-auto text-center">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} <span className="text-slate-950 dark:text-white font-semibold">Harsh Ramchandani</span>
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
          Crafted with passion and precision
        </p>
      </div>
    </footer>
  )
}
