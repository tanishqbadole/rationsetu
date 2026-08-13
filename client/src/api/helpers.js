export const buildQueryString = (params = {}) => {
  const query = new URLSearchParams(params).toString()
  return query ? `?${query}` : ''
}

export const handleApiError = (error) => {
  if (error?.response?.data?.message) {
    return error.response.data.message
  }

  if (error?.message) {
    return error.message
  }

  return 'An unexpected error occurred.'
}
