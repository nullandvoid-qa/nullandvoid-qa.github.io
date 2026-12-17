/**
 * Generate OG image PNG for social sharing.
 * Requires: node >= 18 (uses built-in fetch and canvas via sharp/canvas if available)
 * Fallback: writes a minimal valid PNG if no canvas lib is present.
 *
 * Usage: node scripts/generate-og-image.js
 * Output: images/og-image.png
 */

const fs = require('fs');
const path = require('path');

// Minimal 1x1 transparent PNG (base64) used as fallback
const PLACEHOLDER_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

const OUT_DIR = path.join(__dirname, '..', 'images');

// Try to use canvas (optional dev dependency)
async function generateWithCanvas() {
  const { createCanvas } = require('canvas');
  const W = 1200, H = 630;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, W, H);

  // Inner card
  ctx.fillStyle = '#1a1a1a';
  roundRect(ctx, 32, 32, W - 64, H - 64, 24);
  ctx.fill();

  // Accent border
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 3;
  roundRect(ctx, 32, 32, W - 64, H - 64, 24);
  ctx.stroke();

  // Brand name
  ctx.fillStyle = '#00e5ff';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('Null and Void', 80, 180);

  // Title
  ctx.fillStyle = '#f0f0f0';
  ctx.font = 'bold 82px sans-serif';
  ctx.fillText('QA Course', 80, 290);

  // Subtitle
  ctx.fillStyle = '#9a9a9a';
  ctx.font = '30px sans-serif';
  ctx.fillText('Free QA training from zero to senior — PT-BR & EN', 80, 360);

  // CTA pill
  ctx.fillStyle = '#00e5ff';
  roundRect(ctx, 80, 410, 260, 56, 28);
  ctx.fill();
  ctx.fillStyle = '#111111';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('Start now →', 130, 445);

  return canvas.toBuffer('image/png');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

(async () => {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

  let pngBuf;
  try {
    pngBuf = await generateWithCanvas();
    console.log('Generated og-image.png using canvas.');
  } catch (e) {
    // canvas not installed — write placeholder so the file exists
    pngBuf = PLACEHOLDER_PNG;
    console.log('canvas not available; wrote placeholder og-image.png.');
    console.log('Install `npm install --save-dev canvas` for a real render.');
  }

  const outPath = path.join(OUT_DIR, 'og-image.png');
  fs.writeFileSync(outPath, pngBuf);
  console.log(`Written: ${outPath}`);
})();
