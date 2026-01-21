// Quick script to create placeholder PWA icons
// Run with: node create-placeholder-icons.js

const fs = require('fs');
const path = require('path');

// Create SVG content for icon
const createSVG = (size) => `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="${size}" height="${size}" fill="url(#grad)" rx="${size * 0.15}"/>

  <!-- Book icon -->
  <rect x="${size * 0.25}" y="${size * 0.2}" width="${size * 0.5}" height="${size * 0.6}"
        fill="white" opacity="0.95" rx="${size * 0.02}"/>

  <!-- Lines on book -->
  ${[0, 1, 2, 3, 4].map(i => `
  <rect x="${size * 0.3}" y="${size * (0.28 + i * 0.08)}" width="${size * 0.4}" height="${size * 0.02}"
        fill="#667eea" opacity="0.3" rx="${size * 0.01}"/>`).join('')}

  <!-- Bookmark -->
  <path d="M ${size * 0.7} ${size * 0.2} L ${size * 0.75} ${size * 0.2} L ${size * 0.75} ${size * 0.5} L ${size * 0.725} ${size * 0.45} L ${size * 0.7} ${size * 0.5} Z"
        fill="#764ba2" opacity="0.9"/>
</svg>`;

// Write SVG files
fs.writeFileSync(path.join(__dirname, 'public', 'icon.svg'), createSVG(512));
fs.writeFileSync(path.join(__dirname, 'public', 'icon-192.svg'), createSVG(192));
fs.writeFileSync(path.join(__dirname, 'public', 'icon-512.svg'), createSVG(512));

console.log('✓ SVG icons created!');
console.log('\nNote: These are SVG files. For best PWA support, convert them to PNG:');
console.log('1. Open each SVG in a browser');
console.log('2. Take a screenshot or use browser dev tools to save as PNG');
console.log('3. Save as icon-192.png, icon-512.png, and icon.png');
console.log('\nOr use an online converter: https://cloudconvert.com/svg-to-png');
