<script lang="ts">
  import 'iconify-icon'
  import AuthLayout from '@/layouts/AuthLayout.svelte'
  import AdminLayout from '@/layouts/AdminLayout.svelte'
  import LoginView from '@/views/LoginView.svelte'
  import DashboardView from '@/views/DashboardView.svelte'
  import UsersListView from '@/views/UsersListView.svelte'
  import UserFormView from '@/views/UserFormView.svelte'
  import { pathname } from '@/lib/router'
  import { replace } from '@/lib/router'
  import { authStore } from '@/stores/auth'

  const isProtectedPath = (p: string) =>
    p === '/' ||
    p === '/dashboard' ||
    p === '/users' ||
    p === '/users/new' ||
    (p.startsWith('/users/') && p.endsWith('/edit'))

  $effect(() => {
    const p = $pathname
    const session = $authStore

    if (isProtectedPath(p) && !session) {
      replace('/auth/login')
      return
    }
    if (p === '/auth/login' && session) {
      replace('/')
      return
    }
    if (p === '/') {
      replace('/dashboard')
      return
    }
    const known =
      p === '/auth/login' ||
      p === '/dashboard' ||
      p === '/users' ||
      p === '/users/new' ||
      (p.startsWith('/users/') && p.endsWith('/edit'))
    if (!known) {
      replace('/')
    }
  })

  const currentPath = $derived($pathname)

  const ROUTE_TITLES: Record<string, string> = {
    '/auth/login': 'Login',
    '/dashboard': 'Dashboard',
    '/users': 'Usuarios',
    '/users/new': 'Nuevo usuario',
    '/users/:id/edit': 'Editar usuario',
  }
  function getPageTitle(path: string): string {
    if (ROUTE_TITLES[path]) return ROUTE_TITLES[path]
    if (/^\/users\/[^/]+\/edit$/.test(path)) return 'Editar usuario'
    return 'Esqueleto'
  }
  $effect(() => {
    const p = $pathname
    const title = getPageTitle(p)
    document.title = title ? `Demo - ${title}` : 'Demo'
  })
</script>

{#if currentPath.startsWith('/auth')}
  <AuthLayout>
    <LoginView />
  </AuthLayout>
{:else}
  <AdminLayout>
    {#if currentPath === '/dashboard'}
      <DashboardView />
    {:else if currentPath === '/users'}
      <UsersListView />
    {:else if currentPath === '/users/new'}
      <UserFormView />
    {:else if currentPath.startsWith('/users/') && currentPath.endsWith('/edit')}
      <UserFormView />
    {:else}
      <DashboardView />
    {/if}
  </AdminLayout>
{/if}
