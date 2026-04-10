<script lang="ts">
  /**
   * Modal/Dialog component with overlay and animations
   * Supports title, content, and action buttons
   */

  export let isOpen = false
  export let title: string = ''
  export let onClose: (() => void) | undefined = undefined
  export let closeOnBackdrop = true
  export let closeOnEscape = true

  function handleBackdropClick() {
    if (closeOnBackdrop && onClose) {
      onClose()
    }
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (closeOnEscape && e.key === 'Escape' && onClose) {
      onClose()
    }
  }

  $: if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = 'unset'
  }
</script>

{#if isOpen}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center"
    role="presentation"
    on:click={handleBackdropClick}
  >
    <!-- Backdrop -->
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn" />

    <!-- Modal -->
    <div
      class="
        relative z-10
        w-full max-w-md mx-4
        rounded-lg
        bg-tesla-gray-900 border border-tesla-gray-800
        shadow-tesla-xl
        animate-slideIn
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      on:click|stopPropagation
      on:keydown={handleKeyDown}
    >
      <!-- Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-tesla-gray-800">
        <h2 id="modal-title" class="text-lg font-semibold text-white">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close modal"
          on:click={onClose}
          class="
            flex items-center justify-center w-8 h-8
            rounded-md hover:bg-tesla-gray-800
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
            class="w-5 h-5"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <!-- Content -->
      <div class="px-6 py-4">
        <slot />
      </div>

      <!-- Footer -->
      <div class="flex gap-3 px-6 py-4 border-t border-tesla-gray-800 justify-end">
        <slot name="footer" />
      </div>
    </div>
  </div>
{/if}

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideIn {
    from {
      transform: scale(0.95) translateY(-20px);
      opacity: 0;
    }
    to {
      transform: scale(1) translateY(0);
      opacity: 1;
    }
  }

  :global(.animate-fadeIn) {
    animation: fadeIn 300ms ease-out;
  }

  :global(.animate-slideIn) {
    animation: slideIn 300ms cubic-bezier(0.16, 1, 0.3, 1);
  }

  button {
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
    font-family: inherit;
  }
</style>
