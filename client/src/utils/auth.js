export async function hashPassword(password) {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(digest))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')
}

export function redirectToDashboard(navigate, role) {
  if (role === 'shopkeeper') {
    navigate('/shop')
    return
  }

  if (role === 'admin') {
    navigate('/admin')
    return
  }

  navigate('/dashboard')
}
