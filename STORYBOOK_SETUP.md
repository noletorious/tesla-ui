# Storybook Setup Guide

## Current Status

The Tesla UI component library is fully functional with all 11 components built and ready to use. The components can be used directly in projects or viewed through the demo application.

## About Storybook

Storybook integration has been prepared with:
- Story files for all components in `/stories` directory
- Configured Storybook addons for accessibility (a11y)
- TypeScript support enabled
- Tailwind CSS integration

## Recommended Setup

### Option 1: Use the Demo Application (Currently Working)

The demo application (`src/Demo.svelte`) shows all components in action:

```bash
npm run dev
# Navigate to http://localhost:5173
```

### Option 2: Set Up Storybook

If you want to use Storybook in your environment, follow these steps:

#### Prerequisites
- Node.js 16+
- npm or yarn

#### Installation Steps

1. **Install Storybook CLI** (if not already done):
```bash
npm install -g @storybook/cli
```

2. **Install Storybook for Svelte**:
```bash
npm install -D @storybook/svelte@latest @storybook/builder-webpack5@latest
```

3. **Update `.storybook/main.js`** with correct builder configuration:
```js
export default {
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
```

4. **Run Storybook**:
```bash
npm run storybook
```

5. **Build Storybook** for production/deployment:
```bash
npm run build-storybook
```

## Component Story Files

All story files are located in the `/stories` directory:

- `Button.stories.ts` - Button component variants
- `Input.stories.ts` - Input field with states
- `Card.stories.ts` - Card container
- `Tooltip.stories.ts` - Tooltip positioning
- `Badge.stories.ts` - Badge variants
- `Modal.stories.ts` - Modal dialog
- `Spinner.stories.ts` - Loading spinner
- `Skeleton.stories.ts` - Skeleton loader
- `Progress.stories.ts` - Progress bar
- `Navbar.stories.ts` - Navigation bar
- `Sidebar.stories.ts` - Sidebar navigation

## Troubleshooting

### Issue: "Cannot find builder configuration"

**Solution**: Make sure `core.builder` is specified in `.storybook/main.js`:

```js
core: {
  builder: '@storybook/builder-webpack5'
}
```

### Issue: React peer dependencies warning

**Solution**: If using Storybook 7+, you can safely ignore this if not using addon-docs, or add React:

```bash
npm install -D react react-dom
```

### Issue: TypeScript not processing

**Solution**: Ensure `svelte.config.js` exists and exports vitePreprocess:

```js
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'

export default {
  preprocess: vitePreprocess()
}
```

## Demo Application Features

The demo application (`npm run dev`) includes:

✓ All 11 components displayed
✓ Interactive examples
✓ Real-time updates as you edit code
✓ Tailwind CSS styling preview
✓ Responsive design showcase

## Next Steps

1. **For Development**: Use `npm run dev` to run the demo locally
2. **For Production**: Use `npm run build` to create optimized bundle
3. **For Documentation**: Set up Storybook following the steps above
4. **For Deployment**:
   - Deploy demo: Push `dist/` to Vercel/Netlify
   - Deploy Storybook: Push `storybook-static/` to Vercel/Netlify

## Resources

- [Svelte Documentation](https://svelte.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Storybook Documentation](https://storybook.js.org)
- [Design System Guide](./DESIGN_SYSTEM.md)
