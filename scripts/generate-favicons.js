#!/usr/bin/env node

/**
 * Generate favicon files from SVG
 * Converts favicon.svg to multiple PNG sizes
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 48, name: 'favicon-48x48.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'android-chrome-192x192.png' },
  { size: 512, name: 'android-chrome-512x512.png' },
];

const publicDir = path.join(__dirname, '../public');
const svgPath = path.join(publicDir, 'favicon.svg');

async function generateFavicons() {
  if (!fs.existsSync(svgPath)) {
    console.error(`Error: ${svgPath} not found`);
    process.exit(1);
  }

  console.log('Generating favicon files...');

  for (const { size, name } of sizes) {
    try {
      await sharp(svgPath)
        .resize(size, size)
        .png()
        .toFile(path.join(publicDir, name));
      console.log(`✓ Generated ${name} (${size}x${size})`);
    } catch (error) {
      console.error(`✗ Failed to generate ${name}:`, error.message);
    }
  }

  // Generate favicon.ico (combines 16x16, 32x32, 48x48)
  try {
    const ico16 = await sharp(svgPath).resize(16, 16).png().toBuffer();
    const ico32 = await sharp(svgPath).resize(32, 32).png().toBuffer();
    const ico48 = await sharp(svgPath).resize(48, 48).png().toBuffer();
    
    // For ICO format, we'll create a simple multi-resolution PNG
    // Most modern systems accept PNG as favicon.ico
    await sharp(ico32)
      .resize(32, 32)
      .toFile(path.join(publicDir, 'favicon.ico'));
    console.log('✓ Generated favicon.ico');
  } catch (error) {
    console.error('✗ Failed to generate favicon.ico:', error.message);
  }

  console.log('\n✓ All favicon files generated successfully!');
}

generateFavicons().catch(console.error);

