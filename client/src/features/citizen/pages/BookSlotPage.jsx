import { useMemo, useState } from 'react'

const shops = [
  { id: 1, name: 'Green Park FPS', address: 'Sector 15, Noida' },
  { id: 2, name: 'Shivam FPS', address: 'Sector 18, Noida' },
  { id: 3, name: 'Ravi Nagar FPS', address: 'Sector 22, Noida' },
]

const timeSlots = ['08:00 AM', '09:30 AM', '11:00 AM', '01:00 PM', '03:00 PM']

const availability = {
  '1': ['08:00 AM', '11:00 AM', '03:00 PM'],
  '2': ['09:30 AM', '01:00 PM'],
  '3': ['08:00 AM', '09:30 AM', '11:00 AM', '01:00 PM'],
}

function BookSlotPage() {
  const [selectedShop, setSelectedShop] = useState(shops[0].id)
  const [selectedDate, setSelectedDate] = useState('2026-07-22')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [showModal, setShowModal] = useState(false)

  const availableSlots = useMemo(() => availability[String(selectedShop)] || [], [selectedShop])

  const handleBook = (event) => {
    event.preventDefault()
    if (!selectedSlot) return
    setShowModal(true)
  }

  const selectedShopName = shops.find((shop) => shop.id === selectedShop)?.name || ''

  return (
    <section className="booking-page">
      <form className="booking-card" onSubmit={handleBook}>
        <div className="auth-header">
          <p className="auth-kicker">Queue Booking</p>
          <h2>Book a time slot</h2>
          <p className="auth-subtitle">Choose a fair price shop, date, and time slot.</p>
        </div>

        <label className="auth-field">
          <span>Select Fair Price Shop</span>
          <select value={selectedShop} onChange={(event) => setSelectedShop(Number(event.target.value))}>
            {shops.map((shop) => (
              <option key={shop.id} value={shop.id}>
                {shop.name}
              </option>
            ))}
          </select>
          <small className="helper-text">{shops.find((shop) => shop.id === selectedShop)?.address}</small>
        </label>

        <label className="auth-field">
          <span>Select Date</span>
          <input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} />
        </label>

        <div className="auth-field">
          <span>Select Time Slot</span>
          <div className="slot-grid">
            {timeSlots.map((slot) => {
              const isAvailable = availableSlots.includes(slot)
              return (
                <button
                  key={slot}
                  type="button"
                  className={`slot-chip ${selectedSlot === slot ? 'active' : ''} ${!isAvailable ? 'disabled' : ''}`}
                  onClick={() => isAvailable && setSelectedSlot(slot)}
                  disabled={!isAvailable}
                >
                  {slot}
                </button>
              )
            })}
          </div>
          <small className="helper-text">Available slots are shown in green.</small>
        </div>

        <button type="submit" className="auth-submit">
          Book Slot
        </button>
      </form>

      {showModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <p className="auth-kicker">Booking Confirmed</p>
            <h3>Your slot has been reserved</h3>
            <p>
              <strong>{selectedShopName}</strong>
            </p>
            <p>Date: {selectedDate}</p>
            <p>Time: {selectedSlot}</p>
            <button className="auth-submit" type="button" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default BookSlotPage
