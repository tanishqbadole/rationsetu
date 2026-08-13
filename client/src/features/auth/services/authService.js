import { hashPassword } from '../../../utils/auth'

const USERS_KEY = 'rationSetu.users'
const SESSION_KEY = 'rationSetu.session'

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export async function signupUser({ name, email, password, role }) {
  const users = readUsers()
  const exists = users.some(
    (user) => user.email.toLowerCase() === email.toLowerCase() && user.role === role,
  )

  if (exists) {
    return {
      success: false,
      message: 'An account with this email already exists for this role.',
    }
  }

  const hashedPassword = await hashPassword(password)
  const user = {
    id: Date.now(),
    name,
    email: email.trim(),
    password: hashedPassword,
    role,
  }

  users.push(user)
  writeUsers(users)

  const safeUser = { ...user }
  delete safeUser.password
  return { success: true, user: safeUser }
}

export async function loginUser({ email, password, role }) {
  const users = readUsers()
  const hashedPassword = await hashPassword(password)
  const user = users.find(
    (entry) =>
      entry.email.toLowerCase() === email.toLowerCase() &&
      entry.password === hashedPassword &&
      entry.role === role,
  )

  if (!user) {
    return {
      success: false,
      message: 'Invalid credentials. Try signing up first or use a valid demo account.',
    }
  }

  const safeUser = { ...user }
  delete safeUser.password
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser))
  return { success: true, user: safeUser }
}

export function requestPasswordReset(email) {
  return {
    success: true,
    message: `A password reset link was prepared for ${email}.`,
  }
}

export function getSessionUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
