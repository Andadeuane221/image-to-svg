/**
 * Extracts a palette of dominant colors from an image using the browser canvas.
 * @param {HTMLImageElement} img
 * @param {number} colorCount
 * @returns {string[]} Array of hex color strings
 */
export function extractPalette(img, colorCount = 8) {
  // Offscreen canvas
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imageData.data;

  // Gather all pixel colors (skip fully transparent)
  const colorMap = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];
    if (a < 128) continue; // ignore semi-transparent
    const hex = rgbToHex(r, g, b);
    colorMap.set(hex, (colorMap.get(hex) || 0) + 1);
  }

  // Convert to array and sort by frequency
  const sorted = Array.from(colorMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(entry => entry[0]);

  // If we have fewer distinct colors than requested, return all
  if (sorted.length <= colorCount) return sorted;

  // Simple median cut: we take the top sorted colors after merging close ones
  // For simplicity, just return top `colorCount` by frequency
  return sorted.slice(0, colorCount);
}

function rgbToHex(r, g, b) {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}