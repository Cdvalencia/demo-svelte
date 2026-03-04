<script lang="ts">
  import { authStore } from '@/stores/auth'

  let email = $state('demo@example.com')
  let password = $state('')
  let loading = $state(false)
  let error = $state<string | null>(null)

  function handleSubmit(e: Event) {
    e.preventDefault()
    if (!email.trim()) {
      error = 'El correo es obligatorio.'
      return
    }
    loading = true
    error = null
    try {
      authStore.login(email.trim(), password)
    } catch {
      error = 'No se pudo iniciar sesión. Revisa tu configuración de API.'
    } finally {
      loading = false
    }
  }
</script>

<div class="login">
  <form onsubmit={handleSubmit}>
    <div>
      <label for="email">Correo electrónico</label>
      <input
        id="email"
        type="email"
        name="email"
        autocomplete="email"
        required
        bind:value={email}
      />
    </div>
    <div>
      <label for="password">Contraseña</label>
      <input
        id="password"
        type="password"
        name="password"
        autocomplete="current-password"
        required
        bind:value={password}
      />
    </div>
    {#if error}
      <div>{error}</div>
    {/if}
    <button type="submit" disabled={loading}>
      {loading ? 'Ingresando...' : 'Iniciar sesión'}
    </button>
  </form>
</div>

<style lang="scss">
  @use '@/styles/util/variables' as *;

  .login form {
    display: flex;
    flex-direction: column;
    gap: $spacing-4;
  }

  .login form > div {
    display: flex;
    flex-direction: column;
    gap: $spacing-1;
  }

  .login form > div > label {
    font-size: $font-size-sm;
    font-weight: 500;
    color: $color-text;
  }

  .login form > div > input {
    padding: $spacing-2 $spacing-3;
    font-size: $font-size-sm;
    border-radius: $radius-md;
    border: 1px solid $color-border;
    outline: none;
  }

  .login form > div > input:focus {
    border-color: $c5;
    box-shadow: 0 0 0 1px rgba($c5, 0.2);
  }

  .login form > div:not(:has(label)):not(:has(button)) {
    font-size: $font-size-xs;
    color: $color-danger;
  }

  .login form > button {
    margin-top: $spacing-2;
    padding: $spacing-2 $spacing-3;
    border-radius: $radius-md;
    border: none;
    background-color: $c1;
    color: $color-surface;
    font-size: $font-size-sm;
    font-weight: 500;
    cursor: pointer;
  }

  .login form > button:disabled {
    opacity: 0.7;
    cursor: default;
  }
</style>
