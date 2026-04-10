<script lang="ts">
  /**
   * Skeleton component for content placeholders
   * Simulates loading with pulsing animation
   */

  export let width: string = 'w-full'
  export let height: string = 'h-4'
  export let count: number = 1
  export let rounded: 'sm' | 'md' | 'lg' | 'full' = 'md'

  const roundedClasses = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full'
  }
</script>

<div class="space-y-2">
  {#each Array(count) as _, i (i)}
    <div
      class="
        {width} {height}
        bg-tesla-gray-800
        {roundedClasses[rounded]}
        animate-pulse
      "
      aria-busy="true"
      role="status"
    />
  {/each}
</div>

<style>
  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  :global(.animate-pulse) {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
</style>
