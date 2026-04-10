import type { Meta, StoryObj } from '@storybook/svelte'
import Modal from '../src/lib/Modal.svelte'
import Button from '../src/lib/Button.svelte'

const meta: Meta<Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  },
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
    closeOnBackdrop: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' }
  }
}

export default meta
type Story = StoryObj<Modal>

export const Open: Story = {
  args: {
    isOpen: true,
    title: 'Confirm Action'
  },
  render: (args) => ({
    Component: Modal,
    props: args,
    slots: {
      default: `
        <p class="text-tesla-gray-300 mb-4">
          Are you sure you want to proceed with this action? This cannot be undone.
        </p>
      `,
      footer: `
        <button class="px-4 py-2 rounded-md bg-tesla-gray-700 text-white hover:bg-tesla-gray-600">
          Cancel
        </button>
        <button class="px-4 py-2 rounded-md bg-tesla-accent text-white hover:bg-blue-600">
          Confirm
        </button>
      `
    }
  })
}

export const Closed: Story = {
  args: {
    isOpen: false,
    title: 'Confirm Action'
  },
  render: (args) => ({
    Component: Modal,
    props: args,
    slots: {
      default: 'This modal is closed'
    }
  })
}

export const WithLongContent: Story = {
  args: {
    isOpen: true,
    title: 'Terms and Conditions'
  },
  render: (args) => ({
    Component: Modal,
    props: args,
    slots: {
      default: `
        <div class="space-y-4 max-h-96 overflow-y-auto">
          <p class="text-tesla-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p class="text-tesla-gray-300">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      `,
      footer: `
        <button class="px-4 py-2 rounded-md bg-tesla-gray-700 text-white">Decline</button>
        <button class="px-4 py-2 rounded-md bg-tesla-accent text-white">Accept</button>
      `
    }
  })
}
