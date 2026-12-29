// The four tastes, in the order they are drawn: top, right, bottom, left.
export const TASTES = [
  { key: 'spicy', name: 'Spicy', color: 'var(--color-spicy)' },
  { key: 'sweet', name: 'Sweet', color: 'var(--color-sweet)' },
  { key: 'salty', name: 'Salty', color: 'var(--color-salty)' },
  { key: 'sour', name: 'Sour', color: 'var(--color-sour)' },
];

export const MAX_TASTE = 5;

// Example: "spicy 4, sweet 1, salty 3, sour 2" (read aloud by screen readers).
export function describeTastes(tastes) {
  return TASTES.map(({ key }) => `${key} ${tastes[key]}`).join(', ');
}
