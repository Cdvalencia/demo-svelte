<script lang="ts">
  import { push } from '@/lib/router'
  import { params } from '@/lib/router'
  import { getUserById, createUser, updateUser } from '@/services/usersService'
  import { ROLES } from '@/types/user'

  const id = $derived($params['id'] as string | undefined)
  const isEdit = $derived(Boolean(id))

  let name = $state('')
  let email = $state('')
  let phone = $state('')
  let role = $state<string>(ROLES[0])
  let error = $state<string | null>(null)

  const pageTitle = $derived(isEdit ? 'Editar usuario' : 'Nuevo usuario')

  $effect(() => {
    if (isEdit && id) {
      const user = getUserById(id)
      if (user) {
        name = user.name
        email = user.email
        phone = user.phone
        role = user.role
      } else {
        push('/users')
      }
    } else {
      name = ''
      email = ''
      phone = ''
      role = ROLES[0]
    }
  })

  function cancel() {
    push('/users')
  }

  function handleSubmit(e: Event) {
    e.preventDefault()
    error = null
    if (!name.trim()) {
      error = 'El nombre es obligatorio.'
      return
    }
    if (!email.trim()) {
      error = 'El correo es obligatorio.'
      return
    }

    if (isEdit && id) {
      updateUser({
        id,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role,
      })
    } else {
      createUser({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role,
      })
    }
    push('/users')
  }
</script>

<div class="user-form">
  <section>
    <header>
      <button type="button" onclick={cancel}>
        <iconify-icon icon="mdi:arrow-left"></iconify-icon>
        Volver
      </button>
      <h2>{pageTitle}</h2>
    </header>

    <form onsubmit={handleSubmit}>
      {#if error}
        <div>{error}</div>
      {/if}

      <div>
        <label for="name">Nombre</label>
        <input id="name" type="text" name="name" required bind:value={name} />
      </div>

      <div>
        <label for="email">Correo</label>
        <input id="email" type="email" name="email" required bind:value={email} />
      </div>

      <div>
        <label for="phone">Teléfono</label>
        <input id="phone" type="tel" name="phone" bind:value={phone} />
      </div>

      <div>
        <label for="role">Rol</label>
        <select id="role" name="role" bind:value={role}>
          {#each ROLES as r}
            <option value={r}>{r}</option>
          {/each}
        </select>
      </div>

      <div>
        <button type="button" onclick={cancel}>
          <iconify-icon icon="mdi:close"></iconify-icon>
          Cancelar
        </button>
        <button type="submit">
          <iconify-icon icon="mdi:content-save"></iconify-icon>
          {isEdit ? 'Guardar' : 'Crear'}
        </button>
      </div>
    </form>
  </section>
</div>

<style lang="scss">
  @use '@/styles/util/variables' as *;
  @use '@/styles/util/mixin' as *;

  .user-form {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-height: 100%;
    width: 100%;
    padding-top: $spacing-6;
  }

  .user-form > section {
    background-color: $color-surface;
    border-radius: $radius-lg;
    padding: $spacing-6;
    box-shadow: $shadow-md;
    border: 1px solid $color-border;
    max-width: 420px;
    width: 100%;
  }

  .user-form > section > header {
    margin-bottom: $spacing-6;
  }

  .user-form > section > header > button:first-child {
    margin-bottom: $spacing-3;
    @include button-base;
    padding: $spacing-2 $spacing-4;
    border-color: $color-border;
    background-color: transparent;
    color: $color-text;
  }

  .user-form > section > header > button:first-child :global(iconify-icon) {
    font-size: 1.1rem;
    flex-shrink: 0;
  }

  .user-form > section > header > h2 {
    margin: 0;
    font-size: $font-size-xl;
    font-weight: 600;
    color: $color-text;
  }

  .user-form > section > form {
    display: flex;
    flex-direction: column;
    gap: $spacing-4;
  }

  .user-form > section > form > div:not(:has(label)):not(:has(button)) {
    font-size: $font-size-sm;
    color: $color-danger;
  }

  .user-form > section > form > div {
    display: flex;
    flex-direction: column;
    gap: $spacing-1;
  }

  .user-form > section > form > div > label {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text;
  }

  .user-form > section > form > div > input,
  .user-form > section > form > div > select {
    padding: $spacing-2 $spacing-3;
    font-size: $font-size-sm;
    border-radius: $radius-md;
    border: 1px solid $color-border;
    outline: none;
  }

  .user-form > section > form > div > input:focus,
  .user-form > section > form > div > select:focus {
    border-color: $c5;
  }

  .user-form > section > form > div:last-child {
    flex-direction: row;
    gap: $spacing-3;
    margin-top: $spacing-2;
  }

  .user-form > section > form > div:last-child > button {
    @include button-base;
    padding: $spacing-2 $spacing-4;
    display: inline-flex;
    align-items: center;
    gap: $spacing-2;
  }

  .user-form > section > form > div:last-child > button :global(iconify-icon) {
    font-size: 1.1rem;
    flex-shrink: 0;
  }

  .user-form > section > form > div:last-child > button[type='button'] {
    border-color: $color-border;
    background-color: transparent;
    color: $color-text;
  }

  .user-form > section > form > div:last-child > button[type='submit'] {
    @include button-variant($c1);
  }
</style>
