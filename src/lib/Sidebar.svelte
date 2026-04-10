<script lang="ts">
  /**
   * Sidebar component for navigation
   * Collapsible vertical navigation menu
   */

  export let items: Array<{ label: string; href: string; icon?: string; active?: boolean }> = []
  export let collapsed = false

  interface NavItem {
    label: string
    href: string
    icon?: string
    active?: boolean
  }
</script>

<aside
  class="
    bg-tesla-gray-900 border-r border-tesla-gray-800
    transition-all duration-normal
    {collapsed ? 'w-20' : 'w-64'}
    flex flex-col
  "
>
  <!-- Header -->
  <div class="p-4 border-b border-tesla-gray-800 flex items-center justify-between">
    {#if !collapsed}
      <h2 class="text-lg font-bold text-white">Menu</h2>
    {/if}
    <button
      type="button"
      aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
      on:click={() => (collapsed = !collapsed)}
      class="
        flex items-center justify-center w-8 h-8
        rounded-md hover:bg-tesla-gray-800
        transition-colors duration-normal
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="w-5 h-5 text-tesla-accent"
      >
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>
  </div>

  <!-- Navigation Items -->
  <nav class="flex-1 overflow-y-auto p-4 space-y-2">
    {#each items as item (item.href)}
      <a
        href={item.href}
        title={collapsed ? item.label : undefined}
        class="
          flex items-center gap-3
          px-3 py-2 rounded-md
          text-tesla-gray-400 hover:text-white hover:bg-tesla-gray-800
          transition-colors duration-normal
          {item.active ? 'bg-tesla-accent/10 text-tesla-accent' : ''}
        "
      >
        {#if item.icon}
          <span class="flex-shrink-0 w-5 h-5">{item.icon}</span>
        {/if}
        {#if !collapsed}
          <span class="text-sm font-medium">{item.label}</span>
        {/if}
      </a>
    {/each}
  </nav>

  <!-- Footer Slot -->
  <div class="border-t border-tesla-gray-800 p-4">
    <slot name="footer" />
  </div>
</aside>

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
