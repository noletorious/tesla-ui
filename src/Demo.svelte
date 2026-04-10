<script lang="ts">
  import Button from './lib/Button.svelte'
  import Input from './lib/Input.svelte'
  import Card from './lib/Card.svelte'
  import Badge from './lib/Badge.svelte'
  import Spinner from './lib/Spinner.svelte'
  import Progress from './lib/Progress.svelte'

  let inputValue = ''
  let progressValue = 45
</script>

<main class="min-h-screen bg-[#030303] text-white">
  <div class="max-w-6xl mx-auto px-4 py-16">
    <!-- Header -->
    <div class="mb-16">
      <h1 class="text-5xl font-bold mb-4 bg-gradient-to-r from-[#3b82f6] to-blue-600 bg-clip-text text-transparent">Tesla UI Component Library</h1>
      <p class="text-lg text-tesla-gray-400">Modern Svelte components inspired by Tesla's design language</p>
    </div>

    <!-- Components Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      <!-- Button Section -->
      <Card padding="lg">
        <h2 class="text-2xl font-bold mb-6">Buttons</h2>
        <div class="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
          <Button loading>Loading...</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Card>

      <!-- Input Section -->
      <Card padding="lg">
        <h2 class="text-2xl font-bold mb-6">Input Field</h2>
        <Input
          label="Email"
          placeholder="your@email.com"
          bind:value={inputValue}
          helperText="We'll never share your email"
        />
        <div class="mt-4">
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error="Password must be 8+ characters"
          />
        </div>
      </Card>

      <!-- Badge Section -->
      <Card padding="lg">
        <h2 class="text-2xl font-bold mb-6">Badges</h2>
        <div class="flex flex-wrap gap-3">
          <Badge variant="default" text="Default" />
          <Badge variant="success" text="Success" />
          <Badge variant="warning" text="Warning" />
          <Badge variant="error" text="Error" />
          <Badge variant="info" text="Info" />
          <Badge variant="default" text="Removable" removable />
        </div>
      </Card>

      <!-- Loading Section -->
      <Card padding="lg">
        <h2 class="text-2xl font-bold mb-6">Loading States</h2>
        <div class="space-y-6">
          <Spinner size="md" text="Loading..." />
          <Progress value={progressValue} max={100} showLabel />
        </div>
      </Card>

      <!-- Button Sizes -->
      <Card padding="lg">
        <h2 class="text-2xl font-bold mb-6">Button Sizes</h2>
        <div class="flex flex-wrap gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="md" fullWidth>Full Width</Button>
        </div>
      </Card>

      <!-- Variants Gallery -->
      <Card padding="lg">
        <h2 class="text-2xl font-bold mb-6">Card Variants</h2>
        <div class="space-y-3">
          <Card variant="default">
            <p>Default card with subtle background</p>
          </Card>
          <Card variant="outlined">
            <p>Outlined card with border only</p>
          </Card>
        </div>
      </Card>
    </div>

    <!-- Feature Highlights -->
    <Card padding="lg" variant="outlined" class="mb-16">
      <h2 class="text-2xl font-bold mb-6">Key Features</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h3 class="font-semibold text-tesla-accent mb-2">🎨 Minimal Design</h3>
          <p class="text-tesla-gray-400">Clean, uncluttered interfaces focused on essential elements</p>
        </div>
        <div>
          <h3 class="font-semibold text-tesla-accent mb-2">🌙 Dark Mode First</h3>
          <p class="text-tesla-gray-400">Optimized for dark interfaces with high contrast and smooth transitions</p>
        </div>
        <div>
          <h3 class="font-semibold text-tesla-accent mb-2">♿ Accessible</h3>
          <p class="text-tesla-gray-400">WCAG compliant with proper ARIA labels and keyboard navigation</p>
        </div>
        <div>
          <h3 class="font-semibold text-tesla-accent mb-2">📱 Responsive</h3>
          <p class="text-tesla-gray-400">Mobile-first approach that works beautifully on all screen sizes</p>
        </div>
        <div>
          <h3 class="font-semibold text-tesla-accent mb-2">⚡ TypeScript</h3>
          <p class="text-tesla-gray-400">Full type safety with strict TypeScript configuration</p>
        </div>
        <div>
          <h3 class="font-semibold text-tesla-accent mb-2">🎯 Framework Agnostic</h3>
          <p class="text-tesla-gray-400">Pure Svelte components with zero external dependencies</p>
        </div>
      </div>
    </Card>

    <!-- Component List -->
    <Card padding="lg">
      <h2 class="text-2xl font-bold mb-6">Available Components</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Button
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Input
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Card
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Tooltip
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Badge
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Modal
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Spinner
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Skeleton
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Progress
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Navbar
        </div>
        <div class="flex items-center gap-2">
          <span class="text-tesla-accent">✓</span> Sidebar
        </div>
      </div>
    </Card>
  </div>
</main>

