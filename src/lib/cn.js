// Tiny classname joiner. Filters falsy values; no dependency needed.
export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}
