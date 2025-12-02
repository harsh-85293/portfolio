import { useState } from 'react'
import { projects } from '../data/projects'
import { motion } from 'framer-motion'

const FILTERS = ['All', 'Web', 'DevOps', 'AI']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-950 dark:text-white">Featured Projects</h2>
            <p className="text-lg text-slate-700 dark:text-slate-400 mb-8">Explore my recent work across web development, DevOps, and AI</p>
            
            <div className="flex flex-wrap gap-3 mb-10">
            {FILTERS.map((f) => (
              <button 
                key={f} 
                onClick={() => setFilter(f)} 
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  filter === f 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {list.map((p, idx) => (
              <motion.article 
                key={p.id} 
                className="card group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{p.title}</h3>
                    <p className="text-slate-700 dark:text-slate-300">{p.pitch}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t) => (
                    <span key={t} className="chip text-xs font-medium">{t}</span>
                  ))}
                </div>

                <ul className="space-y-2 mb-6">
                  {p.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  {p.links.live && (
                    <a 
                      href={p.links.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <span>Live Demo</span>
                      <span>↗</span>
                    </a>
                  )}
                  {p.links.github && (
                    <a 
                      href={p.links.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                    >
                      <span>View Code</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
