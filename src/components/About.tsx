import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-16">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="card max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-slate-950 dark:text-white">About</h2>
            <p className="text-lg text-slate-800 dark:text-slate-300 leading-relaxed mb-8">
              I am a student and developer interested in building secure real-time systems, distributed infrastructure, and practical AI tools. I focus on reliability, security, and measurable outcomes.
            </p>

            <h3 className="text-xl font-semibold text-slate-950 dark:text-white mb-4">Education</h3>
            <ul className="space-y-3 text-slate-800 dark:text-slate-300 text-base">
              <li className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/30">
                <strong className="text-slate-950 dark:text-white font-bold">B.E. (Information Science & Engineering)</strong>, The National Institute of Engineering, Mysuru (2022–2026) — CGPA: <strong className="text-indigo-700 dark:text-indigo-400 font-bold">8.4</strong>
              </li>
              <li className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/30">
                CBSE XII: <strong className="text-indigo-700 dark:text-indigo-400 font-bold">87.2%</strong> | CBSE X: <strong className="text-indigo-700 dark:text-indigo-400 font-bold">91.33%</strong>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
