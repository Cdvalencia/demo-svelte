# Esqueleto — Svelte

Backoffice base: login, dashboard, CRUD de usuarios. Datos en localStorage. Layout con sidebar colapsable. SCSS + Iconify.

## Stack

- **Svelte** + **Vite** + TypeScript
- **svelte-spa-router** o **TanStack Router** (rutas, protección)
- **sass** (SCSS)
- **iconify-icon** (web component)

## Comandos

```bash
npm install
npm run dev    # http://localhost:5173
npm run build
npm run preview
```

## Estructura

- `src/stores/auth.ts` — estado de sesión
- `src/lib/router.ts` — rutas y protección
- `src/layouts` — AuthLayout, AdminLayout
- `src/views` — LoginView, DashboardView, UsersListView, UserFormView
- `src/services` — usersService (localStorage), sessionStorage
- `src/styles/util` — variables, base, mixins SCSS

## Credenciales (login simulado)

Cualquier email y contraseña. Sesión en `localStorage`. Usuarios en `esqueleto_users`.

## IDE

[VS Code](https://code.visualstudio.com/) + [Svelte](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode).
