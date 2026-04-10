import type { Meta, StoryObj } from '@storybook/svelte'
import Spinner from '../src/lib/Spinner.svelte'

const meta: Meta<Spinner> = {
  title: 'Components/Loading/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    },
    text: { control: 'text' }
  }
}

export default meta
type Story = StoryObj<Spinner>

export const Small: Story = {
  args: {
    size: 'sm'
  }
}

export const Medium: Story = {
  args: {
    size: 'md'
  }
}

export const Large: Story = {
  args: {
    size: 'lg'
  }
}

export const WithText: Story = {
  args: {
    size: 'md',
    text: 'Loading content...'
  }
}

export const AllSizes: Story = {
  render: () => ({
    Component: Spinner,
    props: {}
  }),
  parameters: {
    layout: 'padded'
  }
}
