import type { Meta, StoryObj } from '@storybook/svelte'
import Input from '../src/lib/Input.svelte'

const meta: Meta<Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    type: {
      control: 'text'
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    value: { control: 'text' }
  }
}

export default meta
type Story = StoryObj<Input>

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email...',
    value: ''
  }
}

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email...',
    error: 'Please enter a valid email address'
  }
}

export const WithHelperText: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter a strong password',
    helperText: 'Must be at least 8 characters'
  }
}

export const Required: Story = {
  args: {
    label: 'Name',
    placeholder: 'John Doe',
    required: true
  }
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Field',
    placeholder: 'Cannot be edited',
    disabled: true
  }
}

export const TextArea: Story = {
  args: {
    label: 'Message',
    type: 'textarea',
    placeholder: 'Type your message here...'
  }
}

export const WithValue: Story = {
  args: {
    label: 'Username',
    placeholder: 'your-username',
    value: 'johndoe'
  }
}
