import type { Meta, StoryObj } from '@storybook/svelte'
import Progress from '../src/lib/Progress.svelte'

const meta: Meta<Progress> = {
  title: 'Components/Loading/Progress',
  component: Progress,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    max: { control: 'number' },
    indeterminate: { control: 'boolean' },
    showLabel: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    }
  }
}

export default meta
type Story = StoryObj<Progress>

export const Empty: Story = {
  args: {
    value: 0,
    max: 100,
    showLabel: true
  }
}

export const Half: Story = {
  args: {
    value: 50,
    max: 100,
    showLabel: true
  }
}

export const Complete: Story = {
  args: {
    value: 100,
    max: 100,
    showLabel: true
  }
}

export const Indeterminate: Story = {
  args: {
    indeterminate: true
  }
}

export const Small: Story = {
  args: {
    size: 'sm',
    value: 75,
    max: 100,
    showLabel: false
  }
}

export const Large: Story = {
  args: {
    size: 'lg',
    value: 60,
    max: 100,
    showLabel: true
  }
}
