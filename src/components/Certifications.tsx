import { achievements } from '../data/achievements'
import { motion } from 'framer-motion'

export default function Certifications() {
  return (
    <section id="certifications" className="py-16">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="card max-w-4xl">
            <h2 className="text-3xl font-bold mb-8 text-slate-950 dark:text-white">Certifications</h2>
            <ul className="space-y-3">
              {achievements.certifications.map((c) => (
                <li key={c} className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/30 text-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors">
                  <span className="text-indigo-600 dark:text-indigo-400 mt-1 text-lg">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
