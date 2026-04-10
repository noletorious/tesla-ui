export const config = {
  stories: ['../stories/**/*.stories.ts'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y'
  ],
  framework: '@storybook/svelte',
  core: {
    builder: '@storybook/builder-webpack5'
  }
}

export default config
