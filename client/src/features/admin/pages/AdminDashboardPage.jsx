import { Link } from 'react-router-dom'

const analytics = [
  { label: 'Total Citizens', value: '1,248' },
  { label: 'Total Shops', value: '36' },
  { label: 'Today\'s Bookings', value: '84' },
  { label: 'Today\'s Visitors', value: '312' },
  { label: 'Active Queues', value: '12' },
]

const recentActivity = [
  { id: 1, title: 'New citizen registration', detail: 'Asha Verma joined the platform.' },
  { id: 2, title: 'Shop updated inventory', detail: 'Green Park FPS adjusted stock levels.' },
  { id: 3, title: 'Queue moved forward', detail: '3 customers served at Shivam FPS.' },
]

const actions = [
  { label: 'Manage Users', to: '/admin' },
  { label: 'Manage Shops', to: '/admin' },
]

function AdminDashboardPage() {
  return (
    <section className="admin-page">
      <div className="admin-grid">
        <article className="dashboard-card hero-card">
          <div>
            <p className="dashboard-kicker">Administration</p>
            <h2>Admin Dashboard</h2>
            <p>Monitor operations, users, shops, and queue health from a single view.</p>
          </div>
          <div className="hero-pill">Operations hub</div>
        </article>

        <div className="analytics-grid">
          {analytics.map((item) => (
            <article key={item.label} className="dashboard-card analytics-card">
              <p className="dashboard-kicker">{item.label}</p>
              <h3>{item.value}</h3>
            </article>
          ))}
        </div>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Recent Activity</p>
          <ul className="dashboard-list">
            {recentActivity.map((activity) => (
              <li key={activity.id}>
                <strong>{activity.title}</strong>
                <span>{activity.detail}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Manage Users</p>
          <p>View, approve, and manage citizen and staff accounts.</p>
          <div className="action-list">
            {actions.map((action) => (
              <Link key={action.label} to={action.to} className="action-button">
                {action.label}
              </Link>
            ))}
          </div>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Manage Shops</p>
          <p>Track shop performance, stock updates, and queue activity.</p>
        </article>
      </div>
    </section>
  )
}

export default AdminDashboardPage
