<script lang="ts">
  /**
   * Progress component for showing completion percentage
   * Supports indeterminate state for unknown progress
   */

  export let value: number = 0
  export let max: number = 100
  export let indeterminate = false
  export let showLabel = false
  export let size: 'sm' | 'md' | 'lg' = 'md'

  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  }

  $: percentage = (value / max) * 100
</script>

<div>
  <div
    class="
      w-full
      rounded-full
      bg-tesla-gray-800 overflow-hidden
      {sizeClasses[size]}
    "
    role="progressbar"
    aria-valuenow={indeterminate ? undefined : value}
    aria-valuemin="0"
    aria-valuemax={max}
    aria-label="Progress"
  >
    <div
      class="
        h-full rounded-full
        bg-gradient-to-r from-tesla-accent to-blue-500
        transition-all duration-normal
        {indeterminate ? 'animate-pulse' : ''}
      "
      style={indeterminate ? '' : `width: ${percentage}%`}
    />
  </div>

  {#if showLabel && !indeterminate}
    <p class="text-sm text-tesla-gray-400 mt-2">
      {Math.round(percentage)}% complete
    </p>
  {/if}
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
