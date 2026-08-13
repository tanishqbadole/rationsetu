import { useEffect, useMemo, useState } from 'react'

const initialQueueState = {
  currentServing: 'A-18',
  myToken: 'A-24',
  estimatedWait: '12 mins',
  peopleAhead: 6,
  progress: 68,
  timeline: [
    { id: 1, label: 'Token A-16', status: 'Completed' },
    { id: 2, label: 'Token A-17', status: 'Completed' },
    { id: 3, label: 'Token A-18', status: 'Serving' },
    { id: 4, label: 'Token A-19', status: 'Upcoming' },
    { id: 5, label: 'Token A-20', status: 'Upcoming' },
  ],
}

const mockUpdates = [
  { currentServing: 'A-18', myToken: 'A-24', estimatedWait: '12 mins', peopleAhead: 6, progress: 68 },
  { currentServing: 'A-19', myToken: 'A-24', estimatedWait: '10 mins', peopleAhead: 5, progress: 74 },
  { currentServing: 'A-20', myToken: 'A-24', estimatedWait: '8 mins', peopleAhead: 4, progress: 80 },
  { currentServing: 'A-21', myToken: 'A-24', estimatedWait: '6 mins', peopleAhead: 3, progress: 86 },
  { currentServing: 'A-22', myToken: 'A-24', estimatedWait: '4 mins', peopleAhead: 2, progress: 92 },
]

function QueueStatusPage() {
  const [queueState, setQueueState] = useState(initialQueueState)
  const [, setTick] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const applyQueueUpdate = (step) => {
    const next = mockUpdates[step % mockUpdates.length]
    setQueueState((prev) => ({
      ...prev,
      ...next,
      timeline: prev.timeline.map((item, index) => {
        if (index === 2) return { ...item, label: `Token ${next.currentServing}`, status: 'Serving' }
        if (index === 3 || index === 4) {
          return { ...item, status: index < 3 ? 'Completed' : 'Upcoming' }
        }
        return item
      }),
    }))
  }

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsRefreshing(true)
      window.setTimeout(() => {
        setTick((prev) => {
          const nextTick = prev + 1
          applyQueueUpdate(nextTick)
          return nextTick
        })
        setIsRefreshing(false)
      }, 600)
    }, 4000)

    return () => window.clearInterval(interval)
  }, [])

  const timelineDisplay = useMemo(() => queueState.timeline, [queueState.timeline])

  const handleRefresh = () => {
    setIsRefreshing(true)
    window.setTimeout(() => {
      setTick((prev) => {
        const nextTick = prev + 1
        applyQueueUpdate(nextTick)
        return nextTick
      })
      setIsRefreshing(false)
    }, 600)
  }

  return (
    <section className="queue-page">
      <div className="queue-card">
        <div className="queue-header">
          <div>
            <p className="auth-kicker">Live Queue Status</p>
            <h2>Current Queue Snapshot</h2>
            <p className="auth-subtitle">Updates automatically every few seconds.</p>
          </div>
          <button className="auth-submit small-btn" type="button" onClick={handleRefresh}>
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        <div className="queue-grid">
          <article className="queue-stat">
            <p className="dashboard-kicker">Current Serving Token</p>
            <h3>{queueState.currentServing}</h3>
          </article>
          <article className="queue-stat">
            <p className="dashboard-kicker">My Token</p>
            <h3>{queueState.myToken}</h3>
          </article>
          <article className="queue-stat">
            <p className="dashboard-kicker">Estimated Waiting Time</p>
            <h3>{queueState.estimatedWait}</h3>
          </article>
          <article className="queue-stat">
            <p className="dashboard-kicker">People Ahead</p>
            <h3>{queueState.peopleAhead}</h3>
          </article>
        </div>

        <div className="progress-block" role="status" aria-live="polite">
          <div className="progress-labels">
            <span>Queue progress</span>
            <strong>{queueState.progress}%</strong>
          </div>
          <div className="progress-bar" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${queueState.progress}%` }} />
          </div>
        </div>

        <div className="timeline-block">
          <p className="dashboard-kicker">Queue Timeline</p>
          <div className="timeline-list">
            {timelineDisplay.map((item) => (
              <div key={item.id} className="timeline-item">
                <div className={`timeline-dot ${item.status.toLowerCase()}`} />
                <div>
                  <strong>{item.label}</strong>
                  <p>{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default QueueStatusPage
