export const handleError = (error, fallback = 'Something went wrong.') => {
  if (typeof error === 'string') {
    return error
  }

  if (error?.message) {
    return error.message
  }

  return fallback
}
