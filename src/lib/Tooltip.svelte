<script lang="ts">
  /**
   * Tooltip component with positioning and animation
   * Shows contextual information on hover
   */

  export let text: string = ''
  export let position: 'top' | 'bottom' | 'left' | 'right' = 'top'
  export let delay: number = 200

  let showTooltip = false
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  function handleMouseEnter() {
    timeoutId = setTimeout(() => {
      showTooltip = true
    }, delay)
  }

  function handleMouseLeave() {
    if (timeoutId) clearTimeout(timeoutId)
    showTooltip = false
  }

  const positionClasses = {
    top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
    bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
    left: 'right-full mr-2 top-1/2 -translate-y-1/2',
    right: 'left-full ml-2 top-1/2 -translate-y-1/2'
  }
</script>

<div
  class="relative inline-block"
  on:mouseenter={handleMouseEnter}
  on:mouseleave={handleMouseLeave}
  role="tooltip"
  aria-label={text}
>
  <slot />

  {#if showTooltip}
    <div
      class="
        absolute z-50
        px-3 py-1.5 text-sm
        bg-tesla-gray-900 text-white
        rounded-md border border-tesla-gray-700
        whitespace-nowrap
        animate-fadeIn
        {positionClasses[position]}
      "
    >
      {text}
    </div>
  {/if}
</div>

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  :global(.animate-fadeIn) {
    animation: fadeIn 150ms ease-out;
  }
</style>
