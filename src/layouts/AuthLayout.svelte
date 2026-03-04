<main class="auth-layout-main">
  <section>
    <header>
      <img src="/logo-light.svg" alt="Esqueleto" />
      <p>Inicia sesión para continuar</p>
    </header>
    <slot />
  </section>
</main>

<style lang="scss">
  @use '@/styles/util/variables' as *;

  .auth-layout-main {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at top, $color-border, $c1);
    padding: $spacing-6;
  }

  .auth-layout-main > section {
    width: 100%;
    max-width: 420px;
    padding: $spacing-8;
    border-radius: $radius-lg;
    background-color: $color-surface;
    box-shadow: $shadow-lg;
  }

  .auth-layout-main > section > header {
    margin-bottom: $spacing-6;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .auth-layout-main > section > header > img {
    display: block;
    height: 2.25rem;
    width: auto;
    margin: 0 0 $spacing-1;
    object-fit: contain;
  }

  .auth-layout-main > section > header > p {
    margin: 0;
    font-size: $font-size-sm;
    color: $color-text-muted;
  }
</style>
