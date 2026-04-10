import type { Meta, StoryObj } from '@storybook/svelte'
import Badge from '../src/lib/Badge.svelte'

const meta: Meta<Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error', 'info']
    },
    removable: { control: 'boolean' },
    text: { control: 'text' }
  }
}

export default meta
type Story = StoryObj<Badge>

export const Default: Story = {
  args: {
    variant: 'default',
    text: 'Badge'
  }
}

export const Success: Story = {
  args: {
    variant: 'success',
    text: 'Success'
  }
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    text: 'Warning'
  }
}

export const Error: Story = {
  args: {
    variant: 'error',
    text: 'Error'
  }
}

export const Info: Story = {
  args: {
    variant: 'info',
    text: 'Information'
  }
}

export const Removable: Story = {
  args: {
    variant: 'default',
    text: 'Removable Badge',
    removable: true
  }
}

export const AllVariants: Story = {
  render: () => ({
    Component: Badge,
    props: {},
    slots: {}
  }),
  parameters: {
    layout: 'padded'
  }
}
