<script lang="ts">
  /**
   * Badge/Tag component with optional removal
   * Supports variants for different semantic meanings
   */

  export let variant: 'default' | 'success' | 'warning' | 'error' | 'info' = 'default'
  export let removable = false
  export let text: string = ''

  function handleRemove() {
    const event = new CustomEvent('remove', { detail: { text } })
    window.dispatchEvent(event)
  }

  const variantClasses = {
    default: 'bg-tesla-gray-800 text-tesla-gray-100 border border-tesla-gray-700',
    success: 'bg-tesla-success/20 text-tesla-success border border-tesla-success/50',
    warning: 'bg-tesla-warning/20 text-tesla-warning border border-tesla-warning/50',
    error: 'bg-tesla-error/20 text-tesla-error border border-tesla-error/50',
    info: 'bg-tesla-accent/20 text-tesla-accent border border-tesla-accent/50'
  }
</script>

<div
  class="
    inline-flex items-center gap-2
    px-3 py-1
    text-sm font-medium
    rounded-full
    transition-all duration-normal
    {variantClasses[variant]}
  "
  role="status"
>
  <slot>{text}</slot>

  {#if removable}
    <button
      type="button"
      aria-label="Remove badge"
      on:click={handleRemove}
      class="
        ml-1 flex items-center justify-center
        w-4 h-4 rounded-full
        hover:bg-white/20
        transition-colors duration-normal
        focus-ring
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-3 h-3"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  {/if}
</div>

<style>
  button {
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
    font-family: inherit;
  }
</style>
