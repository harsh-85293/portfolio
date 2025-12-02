import { profile } from '../data/profile'
import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiArrowRight, FiCode, FiZap, FiTerminal } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import LeetCodeIcon from './icons/LeetCodeIcon'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center py-20 overflow-hidden">
      {/* Enhanced background with radial gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main radial gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-indigo-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl"></div>
        
        {/* Floating blobs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 -right-20 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        
        {/* Grid overlay for tech feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center"
        >
          {/* Left content */}
          <div className="space-y-6 lg:space-y-8">
            {/* Status badge with enhanced styling */}
            <motion.div variants={itemVariants} className="inline-block">
              <div className="inline-flex items-center gap-2.5 glass-strong px-5 py-2.5 rounded-full shadow-lg shadow-green-500/10 hover:shadow-green-500/20 transition-all duration-300 group cursor-default">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-lg shadow-green-500/50"></span>
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  Available for opportunities
                </span>
              </div>
            </motion.div>

            {/* Name with enhanced glow */}
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.1] font-display tracking-tight">
                <span className="inline-block bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 dark:from-white dark:via-indigo-100 dark:to-white bg-clip-text text-transparent dark:drop-shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                  {profile.name}
                </span>
              </h1>
            </motion.div>

            {/* Tagline with better hierarchy */}
            <motion.div variants={itemVariants}>
              <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 dark:text-slate-300/90 leading-relaxed max-w-2xl font-light">
                {profile.tagline}
              </p>
            </motion.div>

            {/* CTA Buttons with improved contrast */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link 
                to="/contact" 
                className="btn btn-primary group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FiMail className="w-5 h-5"/> 
                  <span className="font-semibold">Let's Connect</span>
                  <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <a 
                href={profile.links.github} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-outline group"
              >
                <FiGithub className="w-5 h-5 group-hover:rotate-12 transition-transform"/> 
                <span className="font-semibold">GitHub</span>
              </a>
              
              <a 
                href="/Harsh_Ramchandani_Resume.pdf" 
                download 
                className="btn btn-ghost group"
              >
                <FiTerminal className="w-5 h-5 group-hover:scale-110 transition-transform"/> 
                <span className="font-semibold">Resume</span>
              </a>
            </motion.div>

            {/* Stats badges with enhanced design */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-3 pt-4"
            >
              <div className="chip group hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer">
                <FiCode className="w-4 h-4 inline mr-2 text-indigo-500 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 dark:text-white">{profile.stats.projects}</span>
                <span className="ml-1 text-slate-700 dark:text-slate-200">Projects</span>
              </div>
              <div className="chip group hover:shadow-lg hover:shadow-cyan-500/20 cursor-pointer">
                <FiZap className="w-4 h-4 inline mr-2 text-cyan-500 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 dark:text-white">{profile.stats.techs}</span>
                <span className="ml-1 text-slate-700 dark:text-slate-200">Technologies</span>
              </div>
              <a 
                href={profile.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="chip group hover:shadow-lg hover:shadow-orange-500/20 cursor-pointer"
              >
                <LeetCodeIcon className="w-4 h-4 inline mr-2 text-orange-500 dark:text-orange-400 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-900 dark:text-white">LeetCode</span>
                <span className="ml-1 text-slate-700 dark:text-slate-200">Active</span>
              </a>
            </motion.div>
          </div>

          {/* Right image with refined styling */}
          <motion.div 
            variants={itemVariants}
            className="relative group order-first lg:order-last"
          >
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/30 via-purple-500/20 to-cyan-500/30 rounded-3xl blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Image container with glassmorphism border */}
            <div className="relative">
              <div className="glass-strong rounded-3xl p-1 shadow-2xl shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-500">
                <div className="relative rounded-[22px] overflow-hidden">
                  <img 
                    src="/harsh.jpg" 
                    alt="Harsh Ramchandani" 
                    className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" 
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full blur-2xl animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-cyan-500/30 to-indigo-500/30 rounded-full blur-2xl animate-float" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
