// src/lib/hue.js
// Gives every title its own dark color, so posters that haven't loaded
// (or never will) still look distinct. Same math as the website's hue().
// The same title always produces the same color.

export function hue(title) {
  let h = 0;
  for (const ch of String(title ?? '')) {
    h = (h * 31 + ch.charCodeAt(0)) % 360;
  }
  // The comma format is used because it works on every React Native version.
  return `hsl(${h}, 45%, 26%)`;
}