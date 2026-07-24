// Run this once to generate mannequin PNGs
// node src/utils/generateMannequinImages.js

import fs from 'fs';
import path from 'path';
import { createCanvas, loadImage } from 'canvas';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Your skin tones and hair colors
const skinTones = [
  { id: 'porcelain', hex: '#F5E0D0' },
  { id: 'fair', hex: '#E8C9A0' },
  { id: 'medium', hex: '#D4A088' },
  { id: 'olive', hex: '#C49A7C' },
  { id: 'dark', hex: '#A67B6B' },
];

const hairColors = [
  { id: 'black', hex: '#1A1A1A' },
  { id: 'brown', hex: '#5C3D2E' },
  { id: 'darkbrown', hex: '#3D2B1F' },
  { id: 'blonde', hex: '#D4A06A' },
];

async function generateMannequinImages() {
  // Create directory
  const outputDir = path.join(__dirname, '../../public/mannequins');
  await fs.promises.mkdir(outputDir, { recursive: true });

  console.log('📸 Generating mannequin PNGs...');

  for (const skin of skinTones) {
    for (const hair of hairColors) {
      const filename = `${skin.id}-${hair.id}.png`;
      const outputPath = path.join(outputDir, filename);
      
      // TODO: Render your SVG with the skin and hair colors
      // For now, create a simple placeholder
      const canvas = createCanvas(300, 600);
      const ctx = canvas.getContext('2d');
      
      // Draw a simple mannequin shape with the colors
      ctx.fillStyle = skin.hex;
      ctx.fillRect(100, 50, 100, 400);
      
      ctx.fillStyle = hair.hex;
      ctx.fillRect(100, 20, 100, 50);
      
      const buffer = canvas.toBuffer('image/png');
      await fs.promises.writeFile(outputPath, buffer);
      
      console.log(`  ✅ Generated: ${filename}`);
    }
  }

  console.log('✅ All mannequin images generated!');
}

generateMannequinImages().catch(console.error);