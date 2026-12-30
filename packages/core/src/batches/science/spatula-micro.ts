// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'spatula-micro': 'science',
  'density-column': 'science',
  'ph-strip-roll': 'science',
  'indicator-bottle': 'science',
  'flame-test-loop': 'science',
  'electrolysis-cell': 'science',
  'voltaic-cell': 'science',
  'salt-bridge': 'science',
  'combustion-boat': 'science',
  'gas-bubbles': 'science',
}

export const recipes: Record<string, Recipe> = {
  'spatula-micro': () => [
    path('M4.5 21C3.3 19.8 3.5 18.5 5 17L7.5 14.5L10 17L7.5 19.5C6 21 5.3 21.5 4.5 21Z'),
    path('M8.75 15.75L17 7.5'),
    path('M17 7.5C16.5 5.5 18 3 20.5 2.5C21 5 19.5 7 17 7.5Z'),
  ],
  'density-column': (p) => [
    path('M6 3L18 3'),
    path('M7.5 3L7.5 19C7.5 20.1 8.4 21 9.5 21L14.5 21C15.6 21 16.5 20.1 16.5 19L16.5 3'),
    path('M7.5 9L16.5 9'),
    path('M7.5 13.5L16.5 13.5'),
    path('M7.5 17L16.5 17'),
    round(12, 11.5, 1, p),
  ],
  'ph-strip-roll': (p) => [
    round(10, 10, 6.5, p),
    round(10, 10, 2, p),
    path('M10 16.5L21 16.5L21 20.5L10 20.5'),
    path('M14 16.5L14 20.5'),
    path('M17.5 16.5L17.5 20.5'),
  ],
  'indicator-bottle': (p) => [
    rect(7, 10, 10, 11, R(2.5, p, 5)),
    rect(9, 7, 6, 3, R(0.5, p, 1.5)),
    path('M10 7L10 5C10 3.3 10.8 2.5 12 2.5S14 3.3 14 5L14 7'),
    path(
      'M12 12.5C13.5 14.3 14.2 15.3 14.2 16.3C14.2 17.6 13.2 18.5 12 18.5S9.8 17.6 9.8 16.3C9.8 15.3 10.5 14.3 12 12.5Z',
    ),
  ],
  'flame-test-loop': (p) => [
    path('M12 3.5C14.5 6.5 17 8.2 17 11.3A5 5 0 0 1 7 11.3C7 8.2 9.5 6.5 12 3.5Z'),
    round(12, 12, 2, p),
    path('M12 14L12 18.5'),
    rect(10.5, 18.5, 3, 2.5, R(0.5, p, 1.25)),
  ],
  'electrolysis-cell': () => [
    path('M3.5 9.5L3.5 19C3.5 20.1 4.4 21 5.5 21L18.5 21C19.6 21 20.5 20.1 20.5 19L20.5 9.5'),
    path('M3.5 12.5L20.5 12.5'),
    path('M8.5 17L8.5 5L11 5M15.5 17L15.5 5L13 5'),
    path('M11 2.5L11 7.5'),
    path('M13 3.5L13 6.5'),
    dot(12, 17.5),
  ],
  'voltaic-cell': (p) => [
    path('M2.5 12L2.5 19C2.5 20.1 3.4 21 4.5 21L8.5 21C9.6 21 10.5 20.1 10.5 19L10.5 12'),
    path('M13.5 12L13.5 19C13.5 20.1 14.4 21 15.5 21L19.5 21C20.6 21 21.5 20.1 21.5 19L21.5 12'),
    path('M2.5 15L10.5 15M13.5 15L21.5 15'),
    path('M6.5 18L6.5 5.5L9.5 5.5M17.5 18L17.5 5.5L14.5 5.5'),
    round(12, 5.5, 2.5, p),
  ],
  'salt-bridge': () => [
    path(
      'M5 17L5 7.5C5 5.3 6.8 3.5 9 3.5L15 3.5C17.2 3.5 19 5.3 19 7.5L19 17L16 17L16 8.5C16 7.4 15.1 6.5 14 6.5L10 6.5C8.9 6.5 8 7.4 8 8.5L8 17Z',
    ),
    path('M2.5 13L2.5 19C2.5 20.1 3.4 21 4.5 21L8 21C9.1 21 10 20.1 10 19L10 13'),
    path('M14 13L14 19C14 20.1 14.9 21 16 21L19.5 21C20.6 21 21.5 20.1 21.5 19L21.5 13'),
  ],
  'combustion-boat': () => [
    path('M2.5 15L21.5 15L20 18.5C19.5 19.7 18.5 20.5 17 20.5L7 20.5C5.5 20.5 4.5 19.7 4 18.5Z'),
    path(
      'M12.5 3C13 5.2 16 6 16 9.2C16 11.2 14.3 12.5 12 12.5S8 11.2 8 9.2C8 8 8.6 7 9.5 6.4C9.5 7.4 10 8.1 10.8 8.4C10.3 6.2 11 4.5 12.5 3Z',
    ),
  ],
  'gas-bubbles': (p) => [
    round(8.5, 16, 4.5, p),
    round(16.5, 10, 3.5, p),
    round(9.5, 6, 2, p),
    round(17.5, 18.5, 1.5, p),
    dot(15, 3.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'spatula-micro': P(3, ['lift'], lift(ALL, [12.16, 11.84], 1)),
  'density-column': P(6, ['lift'], lift(5, [12, 11.5], 1.5)),
  'ph-strip-roll': P(5, ['swing'], swing(1, [10, 10], 20)),
  'indicator-bottle': P(4, ['press'], press(2, [12, 7], 1)),
  'flame-test-loop': P(4, ['flicker'], flicker(0, [12, 16])),
  'electrolysis-cell': P(6, ['pop'], pop([3, 4], [12, 5], 0.15)),
  'voltaic-cell': P(5, ['pop'], pop(4, [12, 5.5], 0.2)),
  'salt-bridge': P(3, ['lift'], lift(0, [12, 10.25], 1.2)),
  'combustion-boat': P(2, ['flicker'], flicker(1, [12, 12.5])),
  'gas-bubbles': P(5, ['stagger'], ...stagger([0, 1, 2], { x: 0, y: -1.2 })),
}
