import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const features = [
  {
    title: 'Smart queue booking',
    description: 'Reserve your spot at nearby fair price shops with transparent wait-time updates.',
    icon: '🗂️',
  },
  {
    title: 'Live service updates',
    description: 'Get instant alerts on token progress, booking confirmations, and policy reminders.',
    icon: '📡',
  },
  {
    title: 'Citizen-first support',
    description: 'Track your household services and resolve issues quickly through a trusted digital experience.',
    icon: '🤝',
  },
]

const steps = [
  {
    title: 'Create profile',
    description: 'Register your household profile in a few seconds and keep your service details secure.',
  },
  {
    title: 'Book or track',
    description: 'Choose a slot, monitor your queue, or check real-time status from your dashboard.',
  },
  {
    title: 'Receive updates',
    description: 'Stay informed with SMS-ready notifications and simple action prompts.',
  },
]

const benefits = [
  'Reduce long queues with fair, digital scheduling.',
  'Improve service transparency for citizens and shop staff.',
  'Support inclusive access with multilingual-ready guidance.',
]

const testimonials = [
  {
    quote: 'We reduced walk-in delays and gave families a calm, dependable booking experience.',
    name: 'Asha Rao',
    role: 'Community Service Officer',
  },
  {
    quote: 'The dashboard helped my family book quickly and track service status without confusion.',
    name: 'Ravi Sharma',
    role: 'Verified Citizen',
  },
]

const faqs = [
  {
    question: 'Is RationSetu suitable for government service counters?',
    answer: 'Yes. It is designed to support delivery teams, fair price shops, and citizen service desks with a streamlined workflow.',
  },
  {
    question: 'Can I track my queue status without visiting the shop?',
    answer: 'Absolutely. Citizens can check their status, receive updates, and plan their visit from the dashboard.',
  },
  {
    question: 'Does the platform support mobile usage?',
    answer: 'Yes. The interface is responsive and built to work smoothly on phones, tablets, and desktops.',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg text-slate-600">{description}</p>
    </div>
  )
}

function LandingPage() {
  const [isHeroVisible, setIsHeroVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsHeroVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),_transparent_32%),linear-gradient(135deg,_#f8fffb_0%,_#f0fdf4_100%)] text-slate-900">
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <section className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-white/90 p-4 shadow-[0_24px_80px_-30px_rgba(6,95,70,0.35)] backdrop-blur sm:p-8 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div
              className={`space-y-6 text-center transition-opacity duration-1000 ease-in sm:text-left ${
                isHeroVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-800">
                Smart Queue Management for PDS
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
                  Skip the <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">Queue</span>, Not Your Ration.
                </h1>
                <p className="mx-auto max-w-xl text-lg text-slate-600 sm:mx-0 sm:text-xl">
                  RationSetu brings queue booking, real-time updates, and service transparency into one trusted platform.
                </p>
                <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                  <button className="w-full transform rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl sm:w-auto">
                    Book Slot
                  </button>
                  <button className="w-full transform rounded-full border-2 border-white/40 bg-white/20 px-8 py-3 text-lg font-semibold text-slate-800 shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:shadow-xl sm:w-auto">
                    Learn More
                  </button>
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>
                    Free
                  </span>
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>
                    Fast
                  </span>
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>
                    Secure
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex lg:flex-col lg:gap-8">
              <div className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 shadow-xl">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/30 bg-white/20 p-6 text-center shadow-lg backdrop-blur-md">
                  <div className="inline-flex items-center rounded-full border border-green-200 bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800">
                    Now Serving
                  </div>
                  <p className="mt-4 text-lg font-medium text-slate-700">Queue Token</p>
                  <p className="mt-2 text-6xl font-bold text-slate-800">#A-102</p>
                </div>
              </div>
              <div className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 shadow-xl">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/30 bg-white/20 p-6 text-center shadow-lg backdrop-blur-md">
                  <div className="inline-flex items-center rounded-full border border-amber-200 bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800">
                    Your Status
                  </div>
                  <p className="mt-4 text-lg font-medium text-slate-700">Position in Queue</p>
                  <p className="mt-2 text-5xl font-bold text-slate-800">5th in line</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-emerald-100 bg-white/90 p-6 shadow-sm sm:p-8">
          <SectionHeading
            eyebrow="Statistics"
            title="Trusted service delivery at a glance"
            description="The platform combines clarity, speed, and accessibility for citizens and service staff alike."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { value: '12k+', label: 'Queue bookings handled' },
              { value: '4.9/5', label: 'Citizen satisfaction' },
              { value: '35%', label: 'Less wait time' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-semibold text-emerald-700">{item.value}</p>
                <p className="mt-2 text-sm text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-emerald-100 bg-white/90 p-6 shadow-sm sm:p-8">
          <SectionHeading
            eyebrow="Features"
            title="Everything needed for a calm, efficient visit"
            description="From planning to updates, every step is designed to reduce uncertainty."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-emerald-50 p-6 transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-emerald-100 bg-white/90 p-6 shadow-sm sm:p-8">
            <SectionHeading
              eyebrow="How it works"
              title="A simple journey from booking to service"
              description="The process stays easy for citizens and clear for support teams."
            />
            <div className="mt-8 space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-700 font-semibold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-800 to-emerald-600 p-6 text-white shadow-sm sm:p-8">
            <SectionHeading
              eyebrow="Benefits"
              title="Built for public confidence"
              description="The experience combines structure, convenience, and trust."
            />
            <ul className="mt-8 space-y-3 text-sm text-emerald-50">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 rounded-2xl bg-white/10 p-3">
                  <span className="mt-1 text-lg">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[2rem] border border-emerald-100 bg-white/90 p-6 shadow-sm sm:p-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by frontline teams and citizens"
            description="People rely on RationSetu to make service days smoother and easier to navigate."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-lg leading-7 text-slate-700">“{item.quote}”</p>
                <footer className="mt-4">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-600">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-emerald-100 bg-white/90 p-6 shadow-sm sm:p-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions answered clearly"
            description="Everything you need to know before booking your next service visit."
          />
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-100 bg-white/80 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-center text-sm text-slate-600 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
          <p>© 2026 RationSetu. Trusted civic service access.</p>
          <div className="flex justify-center gap-4 lg:justify-end">
            <a href="#" className="transition hover:text-emerald-700">Privacy</a>
            <a href="#" className="transition hover:text-emerald-700">Terms</a>
            <a href="#" className="transition hover:text-emerald-700">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
