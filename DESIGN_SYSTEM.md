# Tesla UI Design System

## Overview

Tesla UI is a modern, minimalist component library inspired by Tesla's design language. It emphasizes clarity, efficiency, and a sleek dark-mode aesthetic.

## Color Palette

### Primary Colors
- **Background**: `#030303` - Pure black for deep dark mode
- **Foreground**: `#ffffff` - Pure white for text and elements
- **Tesla Accent**: `#3b82f6` - Primary blue for interactive elements
- **Tesla Gray**: Multi-level grayscale for hierarchy and contrast

### Semantic Colors
- **Success**: `#10b981` - Green for positive actions
- **Warning**: `#f59e0b` - Amber for caution
- **Error**: `#ef4444` - Red for destructive actions
- **Info**: `#3b82f6` - Blue for informational content

### Gray Scale
```
50:  #f9f9f9
100: #f2f2f2
200: #e5e5e5
300: #d1d1d1
400: #949494
500: #737373
600: #535353
700: #3d3d3d
800: #262626
900: #0f0f0f
```

## Spacing

Uses an 4px base unit system:

```
0.5:  2px
1:    4px
1.5:  6px
2:    8px
2.5:  10px
3:    12px
3.5:  14px
4:    16px
5:    20px
6:    24px
7:    28px
8:    32px
```

## Typography

### Type Scale
- **xs**: 12px, line-height 16px
- **sm**: 14px, line-height 20px
- **base**: 16px, line-height 24px
- **lg**: 18px, line-height 28px
- **xl**: 20px, line-height 28px
- **2xl**: 24px, line-height 32px
- **3xl**: 30px, line-height 36px
- **4xl**: 36px, line-height 44px

### Font Weights
- **Light**: 300
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700
- **Extrabold**: 800

## Border Radius

- **xs**: 2px
- **sm**: 4px
- **md**: 8px (default)
- **lg**: 12px
- **xl**: 16px
- **2xl**: 20px
- **full**: 9999px

## Transitions

- **fast**: 150ms
- **normal**: 300ms (default)
- **slow**: 500ms

## Shadows

- **tesla-sm**: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
- **tesla-md**: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- **tesla-lg**: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
- **tesla-xl**: 0 20px 25px -5px rgba(0, 0, 0, 0.1)

## Component Principles

### Minimalism
- Clean, uncluttered interfaces
- Focus on essential elements
- Ample whitespace

### Dark Mode First
- Designed for dark mode by default
- High contrast for accessibility
- Subtle gradients for depth

### Responsive Design
- Mobile-first approach
- Scales gracefully across devices
- Touch-friendly interaction targets

### Accessibility
- Semantic HTML
- ARIA labels and attributes
- Keyboard navigation support
- Focus states and keyboard shortcuts

### Performance
- Minimal animations
- Optimized for fast rendering
- Lightweight components

## Usage

### Importing Components

```svelte
<script lang="ts">
  import { Button, Input, Card } from '$lib'
</script>

<Button variant="primary">Click me</Button>
<Input label="Name" placeholder="Enter name..." />
<Card padding="md">Content here</Card>
```

### Customization

Components use Tailwind CSS classes and accept custom classes via props:

```svelte
<Button variant="secondary" class="custom-class">
  Custom Button
</Button>
```

## Component Overview

### Layout
- **Card**: Container with configurable padding and variants
- **Navbar**: Horizontal navigation with responsive mobile menu
- **Sidebar**: Vertical navigation with collapse functionality

### Input
- **Input**: Text, email, password fields with error states
- **Button**: Variants - primary, secondary, ghost, danger

### Feedback
- **Badge**: Colored tags with optional removal
- **Tooltip**: Positioned hints with delay
- **Modal**: Dialog overlay with backdrop

### Loading
- **Spinner**: Animated loading indicator
- **Skeleton**: Placeholder while content loads
- **Progress**: Visual progress bar

## Design Tokens Reference

All design tokens are defined in `tailwind.config.ts` and can be extended or customized there.

For component-specific styling, refer to individual component files for implementation details.
