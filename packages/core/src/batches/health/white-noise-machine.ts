// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'white-noise-machine': 'health',
  'essential-oil-diffuser': 'health',
  'incense-holder': 'health',
  'coloring-book': 'health',
  'helping-hands': 'health',
  'two-figures-embrace': 'health',
  'support-group-circle': 'health',
  'crisis-phone': 'health',
  'semicolon-mark': 'health',
  'breathing-balloon': 'health',
}

export const recipes: Record<string, Recipe> = {
  'white-noise-machine': () => [
    path('M4 13C4 10.5 7.5 8.5 12 8.5S20 10.5 20 13L20 17C20 19.5 16.5 21.5 12 21.5S4 19.5 4 17Z'),
    path('M4 13C4 15.5 7.5 17.5 12 17.5S20 15.5 20 13'),
    path('M8.5 5.5C10.5 4 13.5 4 15.5 5.5'),
    path('M6.5 3.2C9.5 1.7 14.5 1.7 17.5 3.2'),
  ],
  'essential-oil-diffuser': () => [
    path('M6.5 21.5C4 18.5 4.5 13.5 12 9.5C19.5 13.5 20 18.5 17.5 21.5Z'),
    path('M5.3 16.5L18.7 16.5'),
    path('M11 7C9.5 5.8 12.5 4.5 11 2.8'),
    path('M15 7.5C14.5 6 17 5.5 16.5 4'),
  ],
  'incense-holder': () => [
    path('M2.5 17.5L21.5 17.5C21.5 20 19 21.5 16.5 21.5L7.5 21.5C5 21.5 2.5 20 2.5 17.5Z'),
    path('M7 17.5L17 7'),
    path('M17 7C19 5.5 16 4.5 18 2.5'),
    dot(17, 7),
  ],
  'coloring-book': (p) => [
    path('M12 6C9.5 4 6 4 2.5 5L2.5 19C6 18 9.5 18 12 20C14.5 18 18 18 21.5 19L21.5 5C18 4 14.5 4 12 6Z'),
    path('M12 6L12 20'),
    round(7, 12, 1.5, p),
    round(7, 9, 1, p),
    poly(
      [
        [15, 15.5],
        [15, 13.5],
        [18, 7.5],
        [19.5, 8.5],
        [16.8, 14.5],
      ],
      [0.3, 0.3, 0.3, 0.3, 0.3],
      p,
    ),
  ],
  'helping-hands': () => [
    path('M12 10.5S7.5 8 7.5 5.5A2.2 2.2 0 0 1 12 4.8A2.2 2.2 0 0 1 16.5 5.5C16.5 8 12 10.5 12 10.5Z'),
    path('M2.5 12.5L4.5 18L8 21.5L10.5 21.5L10.5 16.5C10.5 15 8 13 7 12.5S5.5 13.3 6.5 14.5L8 16'),
    path('M21.5 12.5L19.5 18L16 21.5L13.5 21.5L13.5 16.5C13.5 15 16 13 17 12.5S18.5 13.3 17.5 14.5L16 16'),
  ],
  'two-figures-embrace': (p) => [
    round(8.5, 6, 3, p),
    round(15.5, 6, 3, p),
    path('M3 21.5L3 16.5C3 13 5.5 11 8.5 11S13.5 13 14 16'),
    path('M21 21.5L21 16.5C21 13 18.5 11 15.5 11'),
    path('M5.5 16.5C8.5 19.5 15.5 20 21 16.5'),
  ],
  'support-group-circle': (p) => [
    round(12, 5, 2, p),
    round(5, 11, 2, p),
    round(19, 11, 2, p),
    round(8, 19, 2, p),
    round(16, 19, 2, p),
    path('M7 7C8 5.8 9 5.5 10.02 5.32M17 7C16 5.8 15 5.5 13.98 5.32'),
    path('M4.5 15C4.7 16.2 5.3 17.2 6.28 17.97M19.5 15C19.3 16.2 18.7 17.2 17.72 17.97'),
    path('M11 19.5L13 19.5'),
  ],
  'crisis-phone': () => [
    path(
      'M5 3.5L8.5 3.5L10.5 8.5L8 10.3C9.2 13 11 14.8 13.7 16L15.5 13.5L20.5 15.5L20.5 19C20.5 20.1 19.6 21 18.5 21C10.5 21 3 13.5 3 5.5C3 4.4 3.9 3.5 5 3.5Z',
    ),
    path('M17 10.5S13 8.3 13 5.8A2 2 0 0 1 17 5.2A2 2 0 0 1 21 5.8C21 8.3 17 10.5 17 10.5Z'),
  ],
  'semicolon-mark': (p) => [
    round(12, 6.5, 3, p),
    path('M15 15A3 3 0 1 0 12 18C12 19.5 11 20.7 9.5 21.5C13 21 15 18.5 15 15Z'),
  ],
  'breathing-balloon': (p) => [
    path('M12 2.5C15.5 2.5 18 5.2 18 8.7S14.5 16 12 16S6 12.2 6 8.7S8.5 2.5 12 2.5Z'),
    poly(
      [
        [12, 16],
        [13.5, 18],
        [10.5, 18],
      ],
      [0.3, 0.3, 0.3],
      p,
    ),
    path('M12 18C11 19.2 13 20.3 12 21.5'),
    path('M2.5 6C1.7 8 1.7 10 2.5 12'),
    path('M21.5 6C22.3 8 22.3 10 21.5 12'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'white-noise-machine': P(4, ['ring'], ...stagger([2, 3], { x: 0, y: -0.8 })),
  'essential-oil-diffuser': P(4, ['mist'], ...stagger([2, 3], { x: 0, y: -0.9 })),
  'incense-holder': P(4, ['smoke'], ...stagger([2], { x: 0.8, y: -0.9 })),
  'coloring-book': P(5, ['scribble'], rattle(4, [15, 15.5], 1)),
  'helping-hands': P(3, ['lift'], lift(0, [12, 6.69], 1)),
  'two-figures-embrace': P(
    5,
    ['embrace'],
    on(0, [8.5, 21], pulse(1, { t: 0, w: 0.7, r: 5 })),
    on(1, [15.5, 21], pulse(1, { t: 0.2, w: 0.7, r: -5 })),
  ),
  'support-group-circle': P(8, ['pulse'], pop([0, 1, 2, 3, 4], [12, 12], 0.06)),
  'crisis-phone': P(2, ['ring'], swing(0, [11.75, 12.25], 10), pop(1, [17, 7], 0.12)),
  'semicolon-mark': P(2, ['pop'], pop(0, [12, 6.5], 0.2), pop(1, [12, 16.75], 0.1)),
  'breathing-balloon': P(
    5,
    ['breathe'],
    pop(0, [12, 16], 0.08),
    on(3, [2.2, 9], pulse(1, { t: 0, w: 0.8, x: -0.6 })),
    on(4, [21.8, 9], pulse(1, { t: 0, w: 0.8, x: 0.6 })),
  ),
}
