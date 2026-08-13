function StatusCard({ title, body, tone = 'default' }) {
  return (
    <div className={`status-card ${tone}`}>
      <p className="dashboard-kicker">{title}</p>
      <p>{body}</p>
    </div>
  )
}

export default StatusCard
