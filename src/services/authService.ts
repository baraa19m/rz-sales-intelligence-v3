import { ROLES, type Role } from '../config/roles'

export type SignInResult = { status: 'ok'; role: Role } | { status: 'unknown-account' }

/** Boundary for the future login API. The server will decide the role of the account. */
export interface AuthService {
  signIn(email: string, password: string): Promise<SignInResult>
}

/**
 * TEMPORARY stand-in until the login API exists: the role is read from the start of the email
 * (admin@, executive@, manager@, rep@, analyst@). The password is never checked or stored.
 * Replace this object with a real implementation; nothing else in the app needs to change.
 */
export const authService: AuthService = {
  signIn: (email) => {
    const prefix = email.split('@')[0].toLowerCase()
    const role = ROLES.find((r) => prefix === r || prefix.startsWith(`${r}.`) || prefix.startsWith(`${r}_`))
    return Promise.resolve(role ? { status: 'ok', role } : { status: 'unknown-account' })
  },
}
