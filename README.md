<div align="center">
  <img width="1200" height="475" alt="EffectVault Banner" src="https://i.ibb.co/60Z6Cnpg/image.png" />

  <h1>✨ EffectVault</h1>
  <p><strong>A curated collection of stunning HTML, CSS, and JavaScript effects</strong></p>
  <p>Copy, paste, and customize beautiful animations and UI effects for your projects</p>
  
  <p>
    <a href="#-features">Features</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-browse-effects">Browse</a> •
    <a href="#-contributing">Contributing</a>
  </p>
</div>

---

## ✨ Features

- 🎨 **Live Previews** - See every effect in action before you use it
- 📋 **Full Source Code** - View and copy complete React component source code
- 🔗 **Open in New Tab** - Preview any effect in fullscreen mode
- 🏷️ **Organized by Category** - Find effects by type (buttons, cards, loaders, backgrounds, etc.)
- 🔍 **Smart Search** - Quickly find effects by name, description, or tags
- 🎯 **Production Ready** - All effects are tested and optimized
- 📱 **Responsive** - Effects work beautifully on all screen sizes
- 🌙 **Dark Theme** - Beautiful dark UI optimized for developers
- ⚡ **Fast & Lightweight** - Minimal dependencies, maximum performance
- 🔄 **Auto-Synced Code** - Source code automatically stays in sync with component files

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/effectvault.git
   cd effectvault
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Building for Production

```bash
npm run build
npm run preview
```

## 🌐 Browse Effects

View all effects live: [EffectVault Demo](https://ai.studio/apps/drive/1QzSAYaSYwk-tB8B0zMqkbhUM5FnTv7Km)

Browse through our collection of effects:
- **Text Effects** - Typography animations and text-based effects
- **Background Effects** - Animated backgrounds and patterns
- **Hover Effects** - Interactive hover animations
- **Card Effects** - Beautiful card components with animations
- **Button Effects** - Stunning button styles and interactions
- **Loaders** - Elegant loading states and spinners

## 💻 Usage

Each effect is a React component that you can:

1. **View Live Preview** - See the effect in action in the preview panel
2. **Open in New Tab** - Click the "Open in New Tab" button to view the effect in fullscreen
3. **Copy Source Code** - View and copy the complete React component source code

Simply click on any effect card to open the detail modal, where you can:
- See a live preview of the effect
- View the full React component source code
- Open the effect in a new tab for fullscreen viewing

## 🤝 Contributing

We love contributions! EffectVault is built by the community, for the community.

### How to Contribute

1. **Fork the repository**
2. **Create a new branch** for your effect: `git checkout -b feature/your-effect-name`
3. **Add your effect component** following the structure below
4. **Register your effect** in `lib/data.ts`
5. **Test your changes** locally
6. **Submit a pull request**

### Quick Contribution Guide

#### Step 1: Create Your Effect Component

Create a new file in `components/effects/` with your effect name:

```bash
# Example: components/effects/YourEffect.tsx
```

Your component should:
- Be a React functional component
- Accept no props (or minimal props if needed)
- Be self-contained with all styles (inline or Tailwind classes)
- Fill the container it's placed in (use `width: 100%` and `height: 100%`)

**Example Structure:**
```tsx
import React from 'react';

const YourEffect: React.FC = () => {
  return (
    <div className="flex items-center justify-center w-full h-full bg-[#050505]">
      {/* Your effect code here */}
    </div>
  );
};

export default YourEffect;
```

#### Step 2: Register in `lib/data.ts`

Add your effect to the `EFFECTS` array in `lib/data.ts`:

```typescript
import YourEffect from '../components/effects/YourEffect';
import yourEffectCode from '../components/effects/YourEffect?raw';

export const EFFECTS: Effect[] = [
  // ... existing effects
  {
    id: 'your-effect-id',
    title: 'Your Effect Title',
    description: 'A brief description of what your effect does.',
    categories: ['category1', 'category2'], // Choose from: 'text', 'background', 'hover', 'card', 'button', 'loader'
    tags: ['react', 'tailwind', 'animation'], // Relevant tags
    dateAdded: '2026-12-15', // Today's date in YYYY-MM-DD format
    likes: 0, // Start at 0
    component: YourEffect,
    code: yourEffectCode // This automatically imports the source code!
  }
];
```

**Important Notes:**
- The `?raw` suffix automatically imports your component's source code as a string
- No need to manually copy-paste code - it stays in sync automatically!
- Make sure your component file is named exactly as you import it

#### Step 3: Test Locally

1. Run `npm run dev`
2. Navigate to your effect in the app
3. Test the preview, fullscreen mode, and code display
4. Ensure it works on different screen sizes

#### Step 4: Submit Your PR

1. Commit your changes: `git commit -m "Add YourEffect component"`
2. Push to your fork: `git push origin feature/your-effect-name`
3. Open a pull request on GitHub

### What Makes a Good Effect?

- ✅ **Clean, readable code** - Well-structured and commented
- ✅ **Self-contained** - All styles and logic in one component
- ✅ **Responsive** - Works on all screen sizes
- ✅ **Performant** - Smooth animations, no jank
- ✅ **Unique** - Adds value to the collection
- ✅ **Accessible** - Follows accessibility best practices when applicable
- ✅ **No external dependencies** - Uses only React and Tailwind (or inline styles)

## 🛠️ Tech Stack

EffectVault is built with modern web technologies:

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Icon library

## 📁 Project Structure

```
improved/
├── components/
│   ├── effects/          # Effect components (one file per effect)
│   │   ├── SpotlightBorder.tsx
│   │   ├── DreamEffect.tsx
│   │   ├── MatrixRain.tsx
│   │   ├── NeonButton.tsx
│   │   ├── PulseLoader.tsx
│   │   └── HoverCard.tsx
│   └── ui/              # Reusable UI components
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── EffectCard.tsx
│       ├── EffectModal.tsx
│       ├── CategoryFilter.tsx
│       └── CodeBlock.tsx
├── lib/
│   └── data.ts          # Effect registry (imports components and source code)
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
├── types.ts             # TypeScript type definitions
├── vite.config.ts       # Vite configuration
└── vite-env.d.ts        # Vite type definitions (enables ?raw imports)
```

### Key Files Explained

- **`components/effects/*.tsx`** - Individual effect components. Each effect is a self-contained React component.
- **`lib/data.ts`** - Central registry of all effects. Uses `?raw` imports to automatically include source code.
- **`App.tsx`** - Main app component with preview mode support (`?preview=id` query parameter).
- **`vite-env.d.ts`** - TypeScript definitions that enable `?raw` imports for source code.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- All contributors who add amazing effects to the library
- The open-source community for inspiration and tools
- Designers and developers who create beautiful effects

## 📧 Contact

- **GitHub Issues** - Report bugs or request features
- **Pull Requests** - Submit your contributions
- **Discussions** - Share ideas and get help

---

<div align="center">
  <p>Made with ❤️ by the EffectVault community</p>
  <p>⭐ Star this repo if you find it useful!</p>
</div>
