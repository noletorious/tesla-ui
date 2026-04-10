<script lang="ts">
  /**
   * Navigation Bar component
   * Horizontal navigation with logo and menu items
   */

  export let brand: string = ''
  export let items: Array<{ label: string; href: string; active?: boolean }> = []

  let mobileMenuOpen = false
</script>

<nav class="bg-tesla-gray-900 border-b border-tesla-gray-800 sticky top-0 z-40">
  <div class="max-w-7xl mx-auto px-4 sm:px-6">
    <div class="flex items-center justify-between h-16">
      <!-- Logo/Brand -->
      <div class="flex-shrink-0">
        {#if brand}
          <a href="/" class="text-xl font-bold text-white hover:text-tesla-accent transition-colors">
            {brand}
          </a>
        {:else}
          <slot name="logo" />
        {/if}
      </div>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center gap-8">
        {#each items as item (item.href)}
          <a
            href={item.href}
            class="
              text-tesla-gray-400 hover:text-white
              transition-colors duration-normal
              {item.active ? 'text-white border-b-2 border-tesla-accent' : ''}
            "
          >
            {item.label}
          </a>
        {/each}
        <slot name="actions" />
      </div>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        aria-label="Toggle menu"
        on:click={() => (mobileMenuOpen = !mobileMenuOpen)}
        class="md:hidden flex items-center justify-center w-8 h-8 rounded-md hover:bg-tesla-gray-800"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          class="w-6 h-6 text-white"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    {#if mobileMenuOpen}
      <div class="md:hidden pb-4 space-y-2">
        {#each items as item (item.href)}
          <a
            href={item.href}
            class="
              block px-4 py-2 rounded-md
              text-tesla-gray-400 hover:text-white hover:bg-tesla-gray-800
              transition-colors duration-normal
              {item.active ? 'bg-tesla-gray-800 text-white' : ''}
            "
          >
            {item.label}
          </a>
        {/each}
        <slot name="mobile-actions" />
      </div>
    {/if}
  </div>
</nav>

<style>
  a {
    text-decoration: none;
  }

  button {
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
  }
</style>
