<script lang="ts">
  /**
   * Button component with multiple variants and states
   * Inspired by Tesla's minimalist design language
   */

  export let variant: 'primary' | 'secondary' | 'ghost' | 'danger' = 'primary'
  export let size: 'sm' | 'md' | 'lg' = 'md'
  export let disabled = false
  export let loading = false
  export let fullWidth = false
  export let type: 'button' | 'submit' | 'reset' = 'button'
  export let ariaLabel: string | undefined = undefined

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  }

  const variantClasses = {
    primary: 'bg-tesla-accent text-white hover:bg-blue-600 active:bg-blue-700',
    secondary: 'bg-tesla-gray-800 text-white hover:bg-tesla-gray-700 active:bg-tesla-gray-600 border border-tesla-gray-600',
    ghost: 'text-tesla-accent hover:bg-tesla-accent/10 active:bg-tesla-accent/20',
    danger: 'bg-tesla-error text-white hover:bg-red-600 active:bg-red-700'
  }

  $: disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
</script>

<button
  {type}
  {disabled}
  aria-label={ariaLabel}
  aria-busy={loading}
  aria-disabled={disabled}
  class="
    inline-flex items-center justify-center
    rounded-md font-medium
    transition-all duration-normal
    focus-ring
    {sizeClasses[size]}
    {variantClasses[variant]}
    {disabledClass}
    {fullWidth ? 'w-full' : ''}
  "
  on:click
  on:mouseenter
  on:mouseleave
>
  {#if loading}
    <svg
      class="mr-2 h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  {/if}
  <slot />
</button>

<style>
  button {
    border: none;
    font-family: inherit;
  }
</style>
