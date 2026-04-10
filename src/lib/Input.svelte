<script lang="ts">
  /**
   * Input/Form Field component with validation states
   * Supports various input types with consistent styling
   */

  export let type: string = 'text'
  export let value: string = ''
  export let placeholder: string = ''
  export let label: string = ''
  export let error: string = ''
  export let disabled = false
  export let required = false
  export let helperText: string = ''
  export let id: string = `input-${Math.random().toString(36).substr(2, 9)}`
  export let ariaLabel: string | undefined = undefined
  export let ariaDescribedby: string | undefined = undefined

  $: inputClass = `
    w-full px-3 py-2 rounded-md
    bg-tesla-gray-800 text-white placeholder-tesla-gray-500
    border border-tesla-gray-600
    transition-all duration-normal
    focus-ring
    ${error ? 'border-tesla-error' : 'focus:border-tesla-accent'}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
  `

  $: describedById = error ? `${id}-error` : helperText ? `${id}-helper` : undefined
</script>

<div class="w-full">
  {#if label}
    <label for={id} class="block text-sm font-medium text-tesla-gray-100 mb-2">
      {label}
      {#if required}
        <span class="text-tesla-error" aria-label="required">*</span>
      {/if}
    </label>
  {/if}

  {#if type === 'textarea'}
    <textarea
      {id}
      bind:value
      {placeholder}
      {disabled}
      {required}
      aria-label={ariaLabel || label}
      aria-describedby={describedById || ariaDescribedby}
      aria-invalid={!!error}
      class={inputClass}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'text'}
    <input
      type="text"
      {id}
      bind:value
      {placeholder}
      {disabled}
      {required}
      aria-label={ariaLabel || label}
      aria-describedby={describedById || ariaDescribedby}
      aria-invalid={!!error}
      class={inputClass}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'email'}
    <input
      type="email"
      {id}
      bind:value
      {placeholder}
      {disabled}
      {required}
      aria-label={ariaLabel || label}
      aria-describedby={describedById || ariaDescribedby}
      aria-invalid={!!error}
      class={inputClass}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'password'}
    <input
      type="password"
      {id}
      bind:value
      {placeholder}
      {disabled}
      {required}
      aria-label={ariaLabel || label}
      aria-describedby={describedById || ariaDescribedby}
      aria-invalid={!!error}
      class={inputClass}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else}
    <input
      type="text"
      {id}
      bind:value
      {placeholder}
      {disabled}
      {required}
      aria-label={ariaLabel || label}
      aria-describedby={describedById || ariaDescribedby}
      aria-invalid={!!error}
      class={inputClass}
      on:input
      on:change
      on:focus
      on:blur
    />
  {/if}

  {#if error}
    <p id="{id}-error" class="text-sm text-tesla-error mt-1" role="alert">{error}</p>
  {:else if helperText}
    <p id="{id}-helper" class="text-sm text-tesla-gray-400 mt-1">{helperText}</p>
  {/if}
</div>

<style>
  input {
    font-family: inherit;
  }
</style>
