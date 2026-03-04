import { writable } from 'svelte/store'
import type { AuthSession, AuthUser } from '../types/auth'
import { getSession, setSession, clearSession } from '../services/sessionStorage'
import { replace } from '../lib/router'

function createAuthStore() {
  const session = writable<AuthSession | null>(getSession())

  return {
    subscribe: session.subscribe,
    set: session.set,

    login(email: string, _password: string) {
      const user: AuthUser = {
        id: 'some-user-id',
        email,
        name: 'Demo User',
      }
      const newSession: AuthSession = { user, token: 'abc' }
      session.set(newSession)
      setSession(newSession)
      replace('/')
    },

    logout() {
      session.set(null)
      clearSession()
      replace('/auth/login')
    },

    restoreSession() {
      session.set(getSession())
    },
  }
}

export const authStore = createAuthStore()
