import type { Meta, StoryObj } from '@storybook/svelte'
import Button from '../src/lib/Button.svelte'

const meta: Meta<Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger']
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' }
  }
}

export default meta
type Story = StoryObj<Button>

export const Primary: Story = {
  args: {
    variant: 'primary'
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Click me'
    }
  })
}

export const Secondary: Story = {
  args: {
    variant: 'secondary'
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Secondary Button'
    }
  })
}

export const Ghost: Story = {
  args: {
    variant: 'ghost'
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Ghost Button'
    }
  })
}

export const Danger: Story = {
  args: {
    variant: 'danger'
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Delete'
    }
  })
}

export const Small: Story = {
  args: {
    size: 'sm'
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Small'
    }
  })
}

export const Large: Story = {
  args: {
    size: 'lg'
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Large Button'
    }
  })
}

export const Loading: Story = {
  args: {
    loading: true
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Loading...'
    }
  })
}

export const Disabled: Story = {
  args: {
    disabled: true
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Disabled'
    }
  })
}

export const FullWidth: Story = {
  args: {
    fullWidth: true
  },
  render: (args) => ({
    Component: Button,
    props: args,
    slots: {
      default: 'Full Width Button'
    }
  })
}
