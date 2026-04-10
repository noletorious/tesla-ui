<script lang="ts">
  /**
   * Card component - container with header and footer support
   * Minimal styling inspired by Tesla's design language
   */

  export let variant: 'default' | 'outlined' = 'default'
  export let padding: 'none' | 'sm' | 'md' | 'lg' = 'md'
  export let clickable = false
  export let href: string | undefined = undefined

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  }

  const variantClasses = {
    default: 'bg-tesla-gray-900 border border-tesla-gray-800',
    outlined: 'bg-transparent border border-tesla-gray-700'
  }

  $: clickableClass = clickable ? 'hover:border-tesla-accent cursor-pointer' : ''
</script>

{#if href}
  <a
    {href}
    class="
      rounded-lg
      transition-all duration-normal
      {variantClasses[variant]}
      {paddingClasses[padding]}
      {clickableClass}
    "
  >
    <slot />
  </a>
{:else}
  <div
    class="
      rounded-lg
      transition-all duration-normal
      {variantClasses[variant]}
      {paddingClasses[padding]}
      {clickableClass}
    "
  >
    <slot />
  </div>
{/if}

<style>
  :global([href]) {
    text-decoration: none;
  }
</style>
