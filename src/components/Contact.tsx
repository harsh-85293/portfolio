import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { FiMail } from 'react-icons/fi'

type FormData = { name: string; email: string; message: string }

export default function Contact() {
  const { register, handleSubmit, reset } = useForm<FormData>()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function onSubmit(data: FormData) {
    setStatus('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'abde22e3-568b-4445-890f-3610b8b1ef46',
          name: data.name,
          email: data.email,
          message: data.message,
        })
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        reset()
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-950 dark:text-white">Get In Touch</h2>
          <p className="text-lg text-slate-700 dark:text-slate-400">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <FiMail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-950 dark:text-white">Email</h3>
                <a
                  href="mailto:harsh.ramchandani122003@gmail.com"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  harsh.ramchandani122003@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-950 dark:text-white">GitHub</h3>
                <a
                  href="https://github.com/harsh-85293"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  @harsh-85293
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <label className="grid">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</span>
                <input
                  {...register('name', { required: true })}
                  placeholder="Your name"
                  className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </label>

              <label className="grid">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</span>
                <input
                  {...register('email', { required: true })}
                  type="email"
                  placeholder="your.email@example.com"
                  className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </label>
            </div>

            <label className="grid">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</span>
              <textarea
                {...register('message', { required: true })}
                placeholder="Tell me about your project or question..."
                rows={6}
                className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              />
            </label>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && (
                <span className="text-green-600 dark:text-green-400 font-medium">✓ Message sent successfully!</span>
              )}
              {status === 'error' && (
                <span className="text-red-600 dark:text-red-400 font-medium">✗ Error sending message. Please try email instead.</span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
