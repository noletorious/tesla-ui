# Tesla UI - Component Library

A modern, minimalist Svelte component library inspired by Tesla's design language. Built with Vite, TypeScript, Tailwind CSS v4, and Storybook.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start Storybook
npm run storybook

# Build for production
npm run build

# Build Storybook
npm run build-storybook
```

## 📦 Components

### Layout
- **Button** - Interactive button with multiple variants
- **Input** - Form input with validation and error states
- **Card** - Container component with padding variants
- **Navbar** - Horizontal navigation with responsive menu
- **Sidebar** - Vertical navigation with collapse

### Feedback
- **Badge** - Semantic tags with variants
- **Tooltip** - Positioned hint text with delay
- **Modal** - Dialog overlay with animations

### Loading States
- **Spinner** - Animated loading indicator
- **Skeleton** - Content placeholder
- **Progress** - Visual progress bar

## 🎨 Design System

Tesla UI follows a minimalist design philosophy:

- **Dark mode first** - Optimized for dark interfaces
- **High contrast** - Accessible color palette
- **Consistent spacing** - 4px base unit system
- **Smooth animations** - Subtle, purposeful transitions
- **Responsive** - Mobile-first approach

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for complete design tokens documentation.

## 🏗️ Project Structure

```
tesla-ui/
├── src/
│   ├── lib/              # Component library
│   │   ├── Button.svelte
│   │   ├── Input.svelte
│   │   ├── Card.svelte
│   │   ├── Navbar.svelte
│   │   ├── Sidebar.svelte
│   │   ├── Tooltip.svelte
│   │   ├── Badge.svelte
│   │   ├── Modal.svelte
│   │   ├── Spinner.svelte
│   │   ├── Skeleton.svelte
│   │   ├── Progress.svelte
│   │   └── index.ts      # Central export
│   ├── App.svelte
│   ├── app.css           # Global styles
│   └── main.ts
├── stories/              # Storybook stories
│   ├── Button.stories.ts
│   ├── Input.stories.ts
│   ├── Card.stories.ts
│   └── ...
├── .storybook/
│   ├── main.ts
│   └── preview.ts
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 💻 Development

### Adding Components

1. Create component in `src/lib/ComponentName.svelte`
2. Add TypeScript props with JSDoc comments
3. Use Tailwind CSS for styling
4. Export in `src/lib/index.ts`

### Creating Stories

1. Create `stories/ComponentName.stories.ts`
2. Define component variants in Storybook
3. Document props and usage examples

### Styling

Components use Tailwind CSS v4 with custom design tokens:

```svelte
<button class="px-4 py-2 rounded-md bg-tesla-accent text-white hover:bg-blue-600">
  Click me
</button>
```

## 🎯 Features

- ✅ **TypeScript** - Full type safety
- ✅ **Accessibility** - WCAG compliant with ARIA labels
- ✅ **Responsive** - Works on all screen sizes
- ✅ **Dark Mode** - Optimized for dark interfaces
- ✅ **Tailwind CSS** - Utility-first styling
- ✅ **Storybook** - Interactive component documentation
- ✅ **Zero Dependencies** - Pure Svelte components

## 🚢 Deployment

### Storybook to Vercel

```bash
npm run build-storybook
# Deploy the 'storybook-static' directory to Vercel
```

## 📚 Resources

- [Svelte Documentation](https://svelte.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Storybook Documentation](https://storybook.js.org)
- [Design System Guide](./DESIGN_SYSTEM.md)

## 📝 License

MIT - Feel free to use in personal or commercial projects.

## 🙌 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using modern web technologies
