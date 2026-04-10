import type { Meta, StoryObj } from '@storybook/svelte'
import Card from '../src/lib/Card.svelte'

const meta: Meta<Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outlined']
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg']
    },
    clickable: { control: 'boolean' }
  }
}

export default meta
type Story = StoryObj<Card>

export const Default: Story = {
  args: {
    variant: 'default',
    padding: 'md'
  },
  render: (args) => ({
    Component: Card,
    props: args,
    slots: {
      default: `
        <h3 class="text-lg font-semibold text-white mb-2">Card Title</h3>
        <p class="text-tesla-gray-400">This is a default card with content.</p>
      `
    }
  })
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    padding: 'md'
  },
  render: (args) => ({
    Component: Card,
    props: args,
    slots: {
      default: `
        <h3 class="text-lg font-semibold text-white mb-2">Outlined Card</h3>
        <p class="text-tesla-gray-400">This is an outlined card.</p>
      `
    }
  })
}

export const Clickable: Story = {
  args: {
    clickable: true,
    padding: 'md'
  },
  render: (args) => ({
    Component: Card,
    props: args,
    slots: {
      default: `
        <h3 class="text-lg font-semibold text-white mb-2">Clickable Card</h3>
        <p class="text-tesla-gray-400">Hover over this card.</p>
      `
    }
  })
}

export const SmallPadding: Story = {
  args: {
    padding: 'sm'
  },
  render: (args) => ({
    Component: Card,
    props: args,
    slots: {
      default: `
        <h3 class="text-base font-semibold text-white mb-1">Compact Card</h3>
        <p class="text-sm text-tesla-gray-400">Small padding card.</p>
      `
    }
  })
}

export const LargePadding: Story = {
  args: {
    padding: 'lg'
  },
  render: (args) => ({
    Component: Card,
    props: args,
    slots: {
      default: `
        <h3 class="text-xl font-semibold text-white mb-4">Spacious Card</h3>
        <p class="text-tesla-gray-400">Large padding for breathing room.</p>
      `
    }
  })
}
