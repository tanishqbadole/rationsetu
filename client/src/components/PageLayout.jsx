import { Link } from 'react-router-dom'

function PageLayout({ title, description, children }) {
  return (
    <section className="page-shell">
      <div className="page-card">
        <p className="page-eyebrow">RationSetu</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
        {children}
        <div className="page-actions">
          <Link to="/" className="page-link">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PageLayout
