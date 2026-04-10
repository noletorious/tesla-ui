import type { Meta, StoryObj } from '@storybook/svelte'
import Navbar from '../src/lib/Navbar.svelte'

const meta: Meta<Navbar> = {
  title: 'Components/Navigation/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  },
  argTypes: {
    brand: { control: 'text' }
  }
}

export default meta
type Story = StoryObj<Navbar>

export const Default: Story = {
  args: {
    brand: 'Tesla UI',
    items: [
      { label: 'Home', href: '/', active: true },
      { label: 'Components', href: '/components' },
      { label: 'Documentation', href: '/docs' },
      { label: 'About', href: '/about' }
    ]
  }
}

export const WithoutBrand: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' }
    ]
  }
}

export const MinimalItems: Story = {
  args: {
    brand: 'My App',
    items: [
      { label: 'Dashboard', href: '/', active: true },
      { label: 'Settings', href: '/settings' }
    ]
  }
}

export const ManyItems: Story = {
  args: {
    brand: 'Platform',
    items: [
      { label: 'Dashboard', href: '/', active: true },
      { label: 'Projects', href: '/projects' },
      { label: 'Team', href: '/team' },
      { label: 'Billing', href: '/billing' },
      { label: 'Documentation', href: '/docs' },
      { label: 'Help', href: '/help' }
    ]
  }
}
