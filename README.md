# Puck Editor Demo Template

> A production-ready Next.js 16 template integrating Puck visual editor with 12 custom components, localStorage persistence, and full responsive design.

**Modified by asseukihuh**

## Overview

This is a complete implementation of [Puck](https://puckeditor.com) - a modular visual editor for React - integrated into a Next.js 16 application with App Router. Unlike basic examples, this template demonstrates real-world patterns including data persistence, responsive design, cross-tab synchronization, and a comprehensive component library.

### What's included

- Next.js 16 (App Router + Server Components + Turbopack)
- Puck 0.20.2 visual editor with custom configuration
- 12 production-ready components (layouts, typography, interactive elements)
- localStorage persistence with cross-tab sync
- Auto-save functionality (10s interval)
- Mobile-first responsive design
- TypeScript throughout

### Architecture

```
User → Next.js App Router → Server Component (page.tsx)
                          ↓
                    Client Component (client.tsx)
                          ↓
                    Puck Editor/Render
                          ↓
                    Custom Components (config/blocks)
                          ↓
                    localStorage persistence
```

## Getting Started

```bash
npm install
npm run dev
```

Navigate to:
- `http://localhost:3000` - Landing page
- `http://localhost:3000/edit` - Visual editor
- `http://localhost:3000/[path]` - View any saved page

## How It Works

### 1. Routing System

The app uses Next.js catch-all routes `[...puckPath]` to handle both editor and viewer modes:

```typescript
// app/[...puckPath]/page.tsx (Server Component)
export default async function Page({ params }) {
  const path = await resolvePuckPath(params.puckPath);
  return <Client path={path} />;
}
```

The path determines the mode:
- `/edit` → Editor mode with Puck component
- `/[anything-else]` → Viewer mode with Render component

### 2. Data Flow

**Initial Load:**
```
initialData (config/initial-data.ts)
  ↓
useDemoData hook (lib/use-demo-data.ts)
  ↓
localStorage.getItem('puck-demo:/')
  ↓
Client component state
```

**On Edit:**
```
User drags component
  ↓
Puck onChange callback
  ↓
setState (currentData)
  ↓
Auto-save useEffect (10s interval)
  ↓
localStorage.setItem
```

**On Publish:**
```
User clicks "Publish"
  ↓
onPublish callback
  ↓
localStorage.setItem('puck-demo:/')
  ↓
Trigger storage event
  ↓
Other tabs update via storage listener
```

### 3. Component Configuration

Each component in `config/blocks` follows this structure:

```typescript
export const MyComponent: ComponentConfig<MyComponentProps> = {
  fields: {
    // Define editable properties
    title: { type: "text" },
    size: { type: "select", options: [...] }
  },
  defaultProps: {
    // Default values
  },
  render: ({ title, size }) => {
    // React component
    return <div>{title}</div>;
  }
};
```

Components are registered in `config/index.tsx`:

```typescript
export const conf: UserConfig = {
  components: { MyComponent, ... },
  categories: {
    layout: { components: ["MyComponent"] }
  }
};
```

## Component Library

### Layout System

**Space** - Spacing utility
- Configurable height/width
- Useful for vertical/horizontal rhythm

**Grid** - CSS Grid wrapper
- 1-5 columns (desktop)
- Auto-responsive: 3→2→1 columns on mobile
- Configurable gap

**Flex** - Flexbox container
- Direction: row/column
- Alignment and justification controls
- Wraps to column on mobile

**Template** - Styled container
- Background color options
- Padding controls
- Acts as a section wrapper

### Typography

**Heading** - h1 to h6
- Sizes: XS, S, M, L, XL, XXL, XXXL
- Semantic HTML tags
- Responsive font scaling with `clamp()`

**Text** - Paragraph text
- Sizes: S, M, L
- Color variants
- Automatic word wrapping

**RichText** - HTML content
- Renders raw HTML
- Styled with global CSS
- Useful for complex formatted text

### Interactive

**Button** - CTA component
- Variants: primary, secondary
- Optional href for links
- Opens links in new tab

**Card** - Content card
- Icon positioning: top/left/right
- Customizable padding
- Modes: flat/card (border styling)
- Horizontal layout for left/right icons

### Sections

**Hero** - Hero banner
- Title, description, image
- Two CTA buttons
- Full-width background
- Responsive button stacking

**Logos** - Logo carousel
- Array of logo objects (src, alt)
- Horizontal scroll on mobile
- Grayscale hover effect

**Stats** - Statistics grid
- Array of stat objects (value, label, description)
- Responsive column count
- Large emphasized values

## Project Structure

```
puck-demo-template/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── styles.css            # Global styles
│   └── [...puckPath]/        # Dynamic editor route
│       ├── page.tsx          # Server Component
│       └── client.tsx        # Client Component (Puck editor)
│
├── config/
│   ├── index.tsx             # Component registry
│   ├── types.ts              # TypeScript types
│   ├── root.tsx              # Root layout component
│   ├── initial-data.ts       # Default page data
│   └── blocks/               # Component definitions (12 components)
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Flex.tsx
│       ├── Grid.tsx
│       ├── Heading.tsx
│       ├── Hero.tsx
│       ├── Logos.tsx
│       ├── RichText.tsx
│       ├── Space.tsx
│       ├── Stats.tsx
│       ├── Template.tsx
│       └── Text.tsx
│
├── lib/
│   ├── resolve-puck-path.ts  # Path resolution utility
│   └── use-demo-data.ts      # Data persistence hook
│
├── package.json
├── tsconfig.json
└── next.config.js
```

## Extending The Template

### Adding a New Component

1. Create the component file:

```typescript
// config/blocks/Newsletter.tsx
import { ComponentConfig } from "@measured/puck";

export type NewsletterProps = {
  title: string;
  buttonText: string;
  placeholder: string;
};

export const Newsletter: ComponentConfig<NewsletterProps> = {
  fields: {
    title: { type: "text", label: "Title" },
    placeholder: { type: "text", label: "Input Placeholder" },
    buttonText: { type: "text", label: "Button Text" },
  },
  defaultProps: {
    title: "Subscribe to our newsletter",
    placeholder: "Enter your email",
    buttonText: "Subscribe",
  },
  render: ({ title, placeholder, buttonText }) => (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", borderRadius: "12px" }}>
      <h3 style={{ marginBottom: "16px" }}>{title}</h3>
      <form style={{ display: "flex", gap: "12px" }}>
        <input
          type="email"
          placeholder={placeholder}
          style={{
            flex: 1,
            padding: "12px 16px",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px 24px",
            backgroundColor: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
          }}
        >
          {buttonText}
        </button>
      </form>
    </div>
  ),
};
```

2. Register it in `config/index.tsx`:

```typescript
import { Newsletter } from "./blocks/Newsletter";

export const conf: UserConfig = {
  components: {
    Newsletter, // Add here
    // ...existing components
  },
  categories: {
    interactive: {
      components: ["Newsletter", "Button"],
    },
  },
};
```

### Responsive Design Pattern

All components use this responsive approach:

```css
/* Desktop first, then override */
.my-component {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

/* Tablet */
@media (max-width: 1024px) {
  .my-component {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 768px) {
  .my-component {
    grid-template-columns: 1fr;
  }
}
```

Or use CSS custom properties:

```typescript
<div style={{
  display: "grid",
  gridTemplateColumns: "repeat(var(--grid-cols, 3), 1fr)",
  gap: "var(--grid-gap, 24px)"
}} />
```

```css
@media (max-width: 768px) {
  .responsive-grid {
    --grid-cols: 1;
    --grid-gap: 16px;
  }
}
```
Data Persistence

Data is saved to browser **localStorage** by default. To use a backend API instead:

**Modify `lib/use-demo-data.ts`**:

```tsx
useEffect(() => {
  const response = await fetch(`/api/pages/${path}`);
  const data = await response.json();
  setData(data);
}, [path]);

## ```

**Modify `app/[...puckPath]/client.tsx`**
**Modifiez `app/[...puckPath]/client.tsx`** :

```tsx
onPublish={async (data) => {
  await fetch(`/api/pages/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}}
```

This ensures when you publish in one tab, other tabs update automatically.

## Technical Stack

```json
{
  "@measured/puck": "^0.20.2",
  "next": "^16.0.8",
  "react": "^19.2.1",
This ensures when you publish in one tab, other tabs update automatically.

## Technical Stack

```json
{
  "@measured/puck": "^0.20.2",    // Visual editor core
  "next": "^16.0.8",               // React framework (App Router)
  "react": "^19.2.1",              // UI library
  "typescript": "^5.5.4"           // Type safety
}
```

**Next.js 16 specifics:**
- App Router with Server Components by default
- Turbopack for faster dev builds
- React 19 with enhanced hooks

## Development

```bash
npm run dev      # Dev server on :3000
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint check
```

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

The template works out-of-the-box on Vercel. If using database persistence, add environment variables in project settings.

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Static Export (Limited)

For static hosting, you'll lose dynamic routes. Only suitable if you pre-render all pages:

```javascript
// next.config.js
module.exports = {
  output: 'export',
  // Note: Dynamic routes won't work
};
```

## Common Issues

**1. Hydration mismatch**
- Cause: localStorage accessed during SSR
- Fix: Already handled with lazy initialization in useState

**2. Cross-tab not syncing**
- Cause: Storage events don't fire in same tab
- Fix: Working as designed, use publish button

**3. Components not appearing in sidebar**
- Check: Component exported in `config/index.tsx`
- Check: Component added to a category

**4. Auto-save not working**
- Check: You're in `/edit` mode (not `/[other-path]`)
- Check: useEffect dependencies are correct

## Resources

- [Puck Documentation](https://puckeditor.com/docs) - Official API reference
- [Next.js App Router](https://nextjs.org/docs/app) - Framework docs
- [Puck Discord](https://discord.gg/D9e4E3MQVZ) - Community support

## License

MIT - asseukihuh

This template is based on [Puck](https://puckeditor.com) by Measured Corporation.
