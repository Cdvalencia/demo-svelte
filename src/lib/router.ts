/**
 * Client-side router: pathname + params, push/replace. Uses Svelte stores for reactivity.
 */

import { writable } from 'svelte/store'

export type Params = Record<string, string>

function getPath(): string {
  if (typeof window === 'undefined') return '/'
  return window.location.pathname || '/'
}

function parsePath(path: string): { pathname: string; params: Params } {
  const base = path.replace(/^\//, '/')
  const segments = base.split('/').filter(Boolean)
  const params: Params = {}
  let pathname: string
  if (segments[0] === 'users' && segments[1] && segments[2] === 'edit') {
    pathname = '/users/:id/edit'
    params['id'] = segments[1]
  } else if (segments[0] === 'users' && segments[1] === 'new') {
    pathname = '/users/new'
  } else if (segments[0] === 'users') {
    pathname = '/users'
  } else if (segments[0] === 'dashboard') {
    pathname = '/dashboard'
  } else if (segments[0] === 'auth' && segments[1] === 'login') {
    pathname = '/auth/login'
  } else if (segments.length === 0) {
    pathname = '/'
  } else {
    pathname = '/' + segments.join('/')
  }
  return { pathname, params }
}

function createRouter() {
  const pathname = writable(getPath())
  const params = writable<Params>(parsePath(getPath()).params)

  function updateState() {
    const path = getPath()
    const parsed = parsePath(path)
    pathname.set(parsed.pathname)
    params.set(parsed.params)
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('popstate', updateState)
    updateState()
  }

  function push(path: string): void {
    window.history.pushState({}, '', path)
    updateState()
  }

  function replace(path: string): void {
    window.history.replaceState({}, '', path)
    updateState()
  }

  return { pathname, params, push, replace, updateState }
}

export const router = createRouter()
export const { pathname, params, push, replace } = router
