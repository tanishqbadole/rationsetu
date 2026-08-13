import { Link } from 'react-router-dom'

const dummyQueue = {
  currentNumber: 'A-24',
  status: 'In progress',
  estimatedWait: '12 mins',
}

const recentVisits = [
  { id: 1, date: '12 Jul 2026', shop: 'Shivam FPS', token: 'A-18' },
  { id: 2, date: '10 Jul 2026', shop: 'Green Park FPS', token: 'A-12' },
]

const announcements = [
  'New queue policy update available for all citizens.',
  'Morning service slots are filling quickly. Book early.',
]

const quickActions = [
  { label: 'Book New Slot', to: '/dashboard/book-slot', icon: '🗓️' },
  { label: 'Queue Status', to: '/dashboard/queue-status', icon: '📍' },
  { label: 'Profile', to: '/dashboard/profile', icon: '👤' },
]

const nearbyFps = [
  { name: 'Green Park FPS', distance: '1.4 km', status: 'Open now' },
  { name: 'Shivam FPS', distance: '2.1 km', status: 'Busy' },
  { name: 'North Gate FPS', distance: '3.0 km', status: 'Open now' },
]

function CitizenDashboardPage() {
  return (
    <section className="min-h-screen bg-[linear-gradient(135deg,_#f8fffb_0%,_#eefcf3_100%)] p-4 text-slate-900 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-[28px] border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_45px_-24px_rgba(6,95,70,0.45)] backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700 text-lg font-semibold text-white">
                RS
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-900">RationSetu</p>
                <p className="text-sm text-emerald-700">Citizen Portal</p>
              </div>
            </div>

            <nav className="mt-8 space-y-2">
              {[
                ['Overview', '/dashboard'],
                ['Book Slot', '/dashboard/book-slot'],
                ['Queue Status', '/dashboard/queue-status'],
                ['Profile', '/dashboard/profile'],
              ].map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  className="flex items-center rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <span className="mr-3 text-base">•</span>
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-700">Need help?</p>
              <p className="mt-2 text-sm text-slate-600">Contact your nearest service desk for assistance.</p>
            </div>
          </aside>

          <div className="space-y-6">
            <header className="rounded-[28px] border border-emerald-100 bg-white/90 p-4 shadow-[0_18px_45px_-24px_rgba(6,95,70,0.35)] backdrop-blur sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Good morning</p>
                  <h1 className="text-2xl font-semibold text-slate-900">Aarav Sharma</h1>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 sm:min-w-[260px]">
                    <span>🔎</span>
                    <input className="w-full bg-transparent outline-none" placeholder="Search services" />
                  </label>
                  <button className="rounded-full border border-slate-200 bg-white p-3 text-lg shadow-sm">🔔</button>
                  <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-700 font-semibold text-white">
                      AS
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Aarav</p>
                      <p className="text-xs text-slate-500">Priority Member</p>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <article className="rounded-[28px] border border-emerald-100 bg-gradient-to-br from-emerald-800 via-emerald-700 to-green-600 p-6 text-white shadow-[0_20px_60px_-25px_rgba(6,95,70,0.55)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-100">Today’s Queue</p>
                    <h2 className="mt-3 text-3xl font-semibold">{dummyQueue.currentNumber}</h2>
                    <p className="mt-2 text-sm text-emerald-50">Status: {dummyQueue.status}</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-3 text-2xl">⏱️</div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/15 p-4">
                    <p className="text-sm text-emerald-100">Estimated waiting time</p>
                    <p className="mt-2 text-2xl font-semibold">{dummyQueue.estimatedWait}</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-4">
                    <p className="text-sm text-emerald-100">Next action</p>
                    <p className="mt-2 text-lg font-semibold">Proceed to counter 3</p>
                  </div>
                </div>

                <Link
                  to="/dashboard/book-slot"
                  className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:-translate-y-1"
                >
                  Book Slot
                </Link>
              </article>

              <article className="rounded-[28px] border border-emerald-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Queue Timeline</p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">Live progress</h3>
                  </div>
                  <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Live</div>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    ['Verified entry', 'Your request has been confirmed'],
                    ['Counter review', 'Your token is now being processed'],
                    ['Service ready', 'The shop is preparing your order'],
                  ].map(([title, detail], index) => (
                    <div key={title} className="flex gap-3">
                      <div className={`mt-1 h-3 w-3 rounded-full ${index === 2 ? 'bg-emerald-700' : 'bg-emerald-300'}`} />
                      <div>
                        <p className="font-semibold text-slate-900">{title}</p>
                        <p className="text-sm text-slate-600">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <article className="rounded-[28px] border border-emerald-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Nearby FPS</p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900">Closest service points</h3>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {nearbyFps.map((fps) => (
                      <div key={fps.name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                        <div>
                          <p className="font-semibold text-slate-900">{fps.name}</p>
                          <p className="text-sm text-slate-600">{fps.distance}</p>
                        </div>
                        <div className={`rounded-full px-3 py-1 text-sm font-medium ${fps.status === 'Open now' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {fps.status}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="rounded-[28px] border border-emerald-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Recent Bookings</p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900">Your recent visits</h3>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {recentVisits.map((visit) => (
                      <div key={visit.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-slate-900">{visit.date}</p>
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">{visit.token}</span>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{visit.shop}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <div className="space-y-6">
                <article className="rounded-[28px] border border-emerald-100 bg-white p-6 shadow-sm">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Announcements</p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">Updates from your service desk</h3>
                  </div>
                  <div className="mt-5 space-y-3">
                    {announcements.map((item) => (
                      <div key={item} className="rounded-2xl border border-slate-200 bg-emerald-50 p-4 text-sm text-slate-700">
                        {item}
                      </div>
                    ))}
                  </div>
                </article>

                <article className="rounded-[28px] border border-emerald-100 bg-white p-6 shadow-sm">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Quick Actions</p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">Jump to essentials</h3>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {quickActions.map((action) => (
                      <Link
                        key={action.label}
                        to={action.to}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-lg">{action.icon}</span>
                          {action.label}
                        </span>
                        <span className="text-emerald-700">→</span>
                      </Link>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CitizenDashboardPage
