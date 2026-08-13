function ErrorState({ title = 'Something went wrong', description = 'Please try again in a moment.' }) {
  return (
    <div className="error-state" role="alert">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default ErrorState
