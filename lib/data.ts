import { Effect } from '../types';
import SpotlightBorder from '../components/effects/SpotlightBorder';
import DreamGridBackground from '../components/effects/DreamEffect';

// Source Code Imports (Raw)
import spotlightBorderCode from '../components/effects/SpotlightBorder?raw';
import dreamEffectCode from '../components/effects/DreamEffect?raw';

export const EFFECTS: Effect[] = [
  {
    id: 'spotlight-border',
    title: 'Spotlight Border',
    description: 'A premium, mouse-tracking spotlight effect that reveals borders and background gradients on hover. Perfect for Bento grids and feature cards.',
    categories: ['card', 'hover', 'background'],
    tags: ['react', 'tailwind', 'mouse-tracking', 'modern'],
    dateAdded: '2026-12-15',
    likes: 342,
    component: SpotlightBorder,
    code: spotlightBorderCode
  },
  {
    id: 'dream-effect',
    title: 'Dream Grid Background',
    description: 'An animated geometric background with floating shapes, parallax effects, and dynamic gradients. Features interactive mouse tracking and smooth shape separation physics.',
    categories: ['background', 'animation', 'interactive'],
    tags: ['react', 'canvas', 'animation', 'parallax', 'geometric', 'interactive'],
    dateAdded: '2026-12-15',
    likes: 128,
    component: DreamGridBackground,
    code: dreamEffectCode
  }
];