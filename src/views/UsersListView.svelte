<script lang="ts">
  import { push } from '@/lib/router'
  import { getUsers, deleteUser } from '@/services/usersService'
  import type { User } from '@/types/user'

  let users = $state<User[]>(getUsers())

  function shortId(id: string) {
    return id.slice(0, 8)
  }

  function loadUsers() {
    users = getUsers()
  }

  function handleDelete(user: User) {
    if (!window.confirm(`¿Eliminar a ${user.name}?`)) return
    deleteUser(user.id)
    loadUsers()
  }
</script>

<div class="users-list">
  <section>
    <header>
      <h2>Usuarios</h2>
      <a
        href="/users/new"
        onclick={(e) => {
          e.preventDefault()
          push('/users/new')
        }}
      >
        <iconify-icon icon="mdi:account-plus"></iconify-icon>
        Nuevo usuario
      </a>
    </header>

    {#if users.length > 0}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Rol</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {#each users as user}
            <tr>
              <td><code>{shortId(user.id)}</code></td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.role}</td>
              <td>
                <a
                  href="/users/{user.id}/edit"
                  title="Editar"
                  onclick={(e) => {
                    e.preventDefault()
                    push(`/users/${user.id}/edit`)
                  }}
                >
                  <iconify-icon icon="mdi:pencil"></iconify-icon>
                  Editar
                </a>
                <button type="button" title="Eliminar" onclick={() => handleDelete(user)}>
                  <iconify-icon icon="mdi:delete"></iconify-icon>
                  Eliminar
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <p>No hay usuarios para mostrar.</p>
      <a
        href="/users/new"
        onclick={(e) => {
          e.preventDefault()
          push('/users/new')
        }}
      >
        <iconify-icon icon="mdi:account-plus"></iconify-icon>
        Nuevo usuario
      </a>
    {/if}
  </section>
</div>

<style lang="scss">
  @use '@/styles/util/variables' as *;

  .users-list > section {
    background-color: $color-surface;
    border-radius: $radius-lg;
    padding: $spacing-5 $spacing-6;
    box-shadow: $shadow-md;
  }

  .users-list > section > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: $spacing-3;
    margin-bottom: $spacing-4;
  }

  .users-list > section > header > h2 {
    margin: 0;
    font-size: $font-size-lg;
    font-weight: 600;
    color: $color-text;
  }

  .users-list > section > header > a {
    display: inline-flex;
    align-items: center;
    gap: $spacing-2;
    padding: $spacing-2 $spacing-4;
    border-radius: $radius-md;
    font-size: $font-size-sm;
    font-weight: 500;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    transition: filter 0.15s ease, box-shadow 0.15s ease;
    background-color: $c1;
    color: $color-surface;
  }

  .users-list > section > header > a:hover {
    filter: brightness(1.05);
  }

  .users-list > section > header > a :global(iconify-icon) {
    font-size: 1.1rem;
    flex-shrink: 0;
  }

  .users-list > section > table {
    width: 100%;
    border-collapse: collapse;
    font-size: $font-size-sm;
  }

  .users-list > section > table th,
  .users-list > section > table td {
    padding: $spacing-2 $spacing-3;
    text-align: left;
  }

  .users-list > section > table thead {
    border-bottom: 1px solid $color-border;
  }

  .users-list > section > table tbody tr:nth-child(even) {
    background-color: $color-bg;
  }

  .users-list > section > table tbody td:first-child > code {
    font-family: ui-monospace, monospace;
    font-size: 0.85em;
    padding: $spacing-1 $spacing-2;
    background-color: $color-bg;
    border-radius: $radius-sm;
  }

  .users-list > section > table tbody td:last-child {
    display: flex;
    gap: $spacing-2;
  }

  .users-list > section > table tbody td:last-child > a {
    display: inline-flex;
    align-items: center;
    gap: $spacing-2;
    padding: $spacing-2 $spacing-4;
    border-radius: $radius-md;
    font-size: $font-size-sm;
    font-weight: 500;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    background-color: $c4;
    color: $color-surface;
  }

  .users-list > section > table tbody td:last-child > a:hover {
    filter: brightness(1.08);
  }

  .users-list > section > table tbody td:last-child > a :global(iconify-icon) {
    font-size: 1.1rem;
    flex-shrink: 0;
  }

  .users-list > section > table tbody td:last-child > button {
    display: inline-flex;
    align-items: center;
    gap: $spacing-2;
    padding: $spacing-2 $spacing-4;
    border-radius: $radius-md;
    font-size: $font-size-sm;
    font-weight: 500;
    border: 1px solid transparent;
    cursor: pointer;
    background-color: $color-danger;
    color: $color-surface;
  }

  .users-list > section > table tbody td:last-child > button:hover {
    filter: brightness(1.1);
  }

  .users-list > section > table tbody td:last-child > button :global(iconify-icon) {
    font-size: 1.1rem;
    flex-shrink: 0;
  }

  .users-list > section > p {
    margin: $spacing-2 0 0;
    font-size: $font-size-sm;
    color: $color-text-muted;
  }

  .users-list > section > p + a {
    display: inline-flex;
    align-items: center;
    gap: $spacing-2;
    margin-top: $spacing-2;
    padding: $spacing-2 $spacing-4;
    border-radius: $radius-md;
    font-size: $font-size-sm;
    font-weight: 500;
    text-decoration: none;
    border: 1px solid transparent;
    cursor: pointer;
    background-color: $c1;
    color: $color-surface;
  }

  .users-list > section > p + a:hover {
    filter: brightness(1.05);
  }

  .users-list > section > p + a :global(iconify-icon) {
    font-size: 1.1rem;
    flex-shrink: 0;
  }
</style>
