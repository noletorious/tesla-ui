import type { Meta, StoryObj } from '@storybook/svelte'
import Sidebar from '../src/lib/Sidebar.svelte'

const meta: Meta<Sidebar> = {
  title: 'Components/Navigation/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  },
  argTypes: {
    collapsed: { control: 'boolean' }
  }
}

export default meta
type Story = StoryObj<Sidebar>

const items = [
  { label: 'Dashboard', href: '/', active: true },
  { label: 'Projects', href: '/projects' },
  { label: 'Team', href: '/team' },
  { label: 'Settings', href: '/settings' },
  { label: 'Documentation', href: '/docs' }
]

export const Default: Story = {
  args: {
    items,
    collapsed: false
  }
}

export const Collapsed: Story = {
  args: {
    items,
    collapsed: true
  }
}

export const WithIcons: Story = {
  args: {
    collapsed: false,
    items: [
      { label: 'Dashboard', href: '/', active: true, icon: '📊' },
      { label: 'Projects', href: '/projects', icon: '📁' },
      { label: 'Team', href: '/team', icon: '👥' },
      { label: 'Settings', href: '/settings', icon: '⚙️' }
    ]
  }
}

export const MinimalItems: Story = {
  args: {
    items: [
      { label: 'Home', href: '/', active: true },
      { label: 'Settings', href: '/settings' }
    ],
    collapsed: false
  }
}

export const ExpandedWithMany: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/', active: true, icon: '📊' },
      { label: 'Analytics', href: '/analytics', icon: '📈' },
      { label: 'Projects', href: '/projects', icon: '📁' },
      { label: 'Team', href: '/team', icon: '👥' },
      { label: 'Integrations', href: '/integrations', icon: '🔗' },
      { label: 'Settings', href: '/settings', icon: '⚙️' }
    ],
    collapsed: false
  }
}
