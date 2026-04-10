import type { Meta, StoryObj } from '@storybook/svelte'
import Tooltip from '../src/lib/Tooltip.svelte'
import Button from '../src/lib/Button.svelte'

const meta: Meta<Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    position: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right']
    },
    text: { control: 'text' },
    delay: { control: 'number' }
  }
}

export default meta
type Story = StoryObj<Tooltip>

export const Top: Story = {
  args: {
    text: 'Tooltip on top',
    position: 'top'
  },
  render: (args) => ({
    Component: Tooltip,
    props: args,
    slots: {
      default: `<button class="px-4 py-2 rounded-md bg-tesla-accent text-white">Hover me</button>`
    }
  })
}

export const Bottom: Story = {
  args: {
    text: 'Tooltip on bottom',
    position: 'bottom'
  },
  render: (args) => ({
    Component: Tooltip,
    props: args,
    slots: {
      default: `<button class="px-4 py-2 rounded-md bg-tesla-accent text-white">Hover me</button>`
    }
  })
}

export const Left: Story = {
  args: {
    text: 'Tooltip on left',
    position: 'left'
  },
  render: (args) => ({
    Component: Tooltip,
    props: args,
    slots: {
      default: `<button class="px-4 py-2 rounded-md bg-tesla-accent text-white">Hover me</button>`
    }
  })
}

export const Right: Story = {
  args: {
    text: 'Tooltip on right',
    position: 'right'
  },
  render: (args) => ({
    Component: Tooltip,
    props: args,
    slots: {
      default: `<button class="px-4 py-2 rounded-md bg-tesla-accent text-white">Hover me</button>`
    }
  })
}

export const DelayedDisplay: Story = {
  args: {
    text: 'Appears after 500ms',
    delay: 500
  },
  render: (args) => ({
    Component: Tooltip,
    props: args,
    slots: {
      default: `<button class="px-4 py-2 rounded-md bg-tesla-accent text-white">Hover me</button>`
    }
  })
}
