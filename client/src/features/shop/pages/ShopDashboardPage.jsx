import { useState } from 'react'

const initialQueue = [
  { id: 1, token: 'A-19', name: 'Asha Devi', status: 'Waiting' },
  { id: 2, token: 'A-20', name: 'Rohit Kumar', status: 'Waiting' },
  { id: 3, token: 'A-21', name: 'Meera Singh', status: 'Waiting' },
]

const bookings = [
  { id: 1, name: 'Priya Jain', time: '08:00 AM', token: 'A-17' },
  { id: 2, name: 'Karan Verma', time: '09:30 AM', token: 'A-18' },
]

const stock = [
  { item: 'Rice', level: 'High' },
  { item: 'Wheat', level: 'Medium' },
  { item: 'Sugar', level: 'Low' },
]

const notifications = [
  'Queue is moving smoothly.',
  '2 bookings scheduled for today.',
  'Sugar stock is running low.',
]

function ShopDashboardPage() {
  const [queue, setQueue] = useState(initialQueue)
  const [currentServing, setCurrentServing] = useState('A-18')
  const [statusMessage, setStatusMessage] = useState('Ready to serve the next customer.')

  const nextCustomer = queue[0]

  const handleServe = () => {
    if (!nextCustomer) return
    setStatusMessage(`Marked ${nextCustomer.name} as served.`)
    setCurrentServing(nextCustomer.token)
    setQueue((prev) => prev.slice(1))
  }

  const handleCallNext = () => {
    if (!nextCustomer) {
      setStatusMessage('No customers waiting.')
      return
    }
    setStatusMessage(`Calling ${nextCustomer.name} (${nextCustomer.token}).`)
  }

  return (
    <section className="shop-page">
      <div className="shop-grid">
        <article className="dashboard-card hero-card">
          <div>
            <p className="dashboard-kicker">Fair Price Shop</p>
            <h2>Shopkeeper Dashboard</h2>
            <p>Manage daily queue flow, bookings, and stock with dummy controls.</p>
          </div>
          <div className="hero-pill">Live ops</div>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Today’s Queue</p>
          <ul className="dashboard-list">
            {queue.map((customer) => (
              <li key={customer.id}>
                <strong>{customer.token}</strong>
                <span>{customer.name}</span>
                <span>{customer.status}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Current Serving Token</p>
          <h3>{currentServing}</h3>
          <p>{statusMessage}</p>
          <div className="action-list">
            <button className="action-button" type="button" onClick={handleServe}>
              Mark Customer Served
            </button>
            <button className="action-button" type="button" onClick={handleCallNext}>
              Call Next Customer
            </button>
          </div>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Next Customer</p>
          <h3>{nextCustomer ? nextCustomer.token : 'None'}</h3>
          <p>{nextCustomer ? nextCustomer.name : 'No pending customers.'}</p>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Today’s Bookings</p>
          <ul className="dashboard-list">
            {bookings.map((booking) => (
              <li key={booking.id}>
                <strong>{booking.name}</strong>
                <span>{booking.time}</span>
                <span>Token {booking.token}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Stock Overview</p>
          <ul className="dashboard-list">
            {stock.map((item) => (
              <li key={item.item}>
                <strong>{item.item}</strong>
                <span>Level: {item.level}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-card">
          <p className="dashboard-kicker">Notifications</p>
          <ul className="dashboard-list">
            {notifications.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default ShopDashboardPage
