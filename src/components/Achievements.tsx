import { achievements } from '../data/achievements'
import { motion } from 'framer-motion'

export default function Achievements() {
  return (
    <section id="achievements" className="py-16">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="card max-w-4xl">
            <h2 className="text-3xl font-bold mb-8 text-slate-950 dark:text-white">Position of Responsibility</h2>
            <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-200 dark:border-indigo-800">
              <strong className="text-xl text-slate-950 dark:text-white block mb-2">{achievements.hackfest.title}</strong>
              <div className="text-base text-indigo-700 dark:text-indigo-300 font-medium mb-4">{achievements.hackfest.role}</div>
              
              <ul className="space-y-3 mt-4">
                {achievements.hackfest.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-800 dark:text-slate-300">
                    <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
