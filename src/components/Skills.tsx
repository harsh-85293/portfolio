import { skills } from '../data/skills'
import { motion } from 'framer-motion'

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="chip">{children}</span>
}

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="card">
            <h2 className="text-3xl font-bold mb-8 text-slate-950 dark:text-white">Skills</h2>
            <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-lg mb-3 text-slate-950 dark:text-white">Languages</h3>
              <div className="flex gap-2 flex-wrap">{skills.languages.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-slate-950 dark:text-white">Frontend</h3>
              <div className="flex gap-2 flex-wrap">{skills.frontend.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-slate-950 dark:text-white">Backend & DB</h3>
              <div className="flex gap-2 flex-wrap">{[...skills.backend, ...skills.databases].map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-slate-950 dark:text-white">DevOps / Cloud</h3>
              <div className="flex gap-2 flex-wrap">{skills.devops.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-slate-950 dark:text-white">Observability</h3>
              <div className="flex gap-2 flex-wrap">{skills.observability.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-slate-950 dark:text-white">Tools</h3>
              <div className="flex gap-2 flex-wrap">{skills.tools.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
