import type { Meta, StoryObj } from '@storybook/svelte'
import Skeleton from '../src/lib/Skeleton.svelte'

const meta: Meta<Skeleton> = {
  title: 'Components/Loading/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded'
  },
  argTypes: {
    width: { control: 'text' },
    height: { control: 'text' },
    count: { control: 'number' },
    rounded: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'full']
    }
  }
}

export default meta
type Story = StoryObj<Skeleton>

export const Default: Story = {
  args: {
    width: 'w-full',
    height: 'h-4',
    count: 1
  }
}

export const Multiple: Story = {
  args: {
    width: 'w-full',
    height: 'h-4',
    count: 3
  }
}

export const Text: Story = {
  args: {
    width: 'w-64',
    height: 'h-4',
    count: 2
  }
}

export const Avatar: Story = {
  args: {
    width: 'w-12',
    height: 'h-12',
    count: 1,
    rounded: 'full'
  }
}

export const Card: Story = {
  render: () => ({
    Component: Skeleton,
    props: {}
  }),
  parameters: {
    layout: 'padded'
  }
}
