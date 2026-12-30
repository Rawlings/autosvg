// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'club-sandwich': 'food',
  'mac-and-cheese': 'food',
  'buffalo-wing': 'food',
  'apple-pie': 'food',
  sundae: 'food',
  milkshake: 'food',
  'banana-split': 'food',
  'pancake-syrup-bottle': 'food',
  'bacon-strip': 'food',
  'fried-egg': 'food',
}

export const recipes: Record<string, Recipe> = {
  'club-sandwich': (p) => [
    poly(
      [
        [1.5, 21],
        [19.5, 21],
        [19.5, 8.5],
      ],
      [1.5, 1.5, 1.5],
      p,
    ),
    path('M9.5 15.5L19.5 15.5'),
    path(
      'M5.1 18.58C6.2 18.5 6.2 17.7 7.4 17.7S8.6 18.5 9.8 18.5S11 17.7 12.2 17.7S13.4 18.5 14.6 18.5S15.8 17.7 17 17.7S18.2 18.5 19.5 18.5',
    ),
    path('M14.5 12L14.5 6'),
    round(14.5, 4.5, 1.5, p),
  ],
  'mac-and-cheese': () => [
    path('M3 12L21 12C21 16.5 17 20 12 20S3 16.5 3 12Z'),
    path('M4.5 12C4 7 7.5 4 11.5 4.5L11.5 7.5C9.5 7.5 8 9.5 8 12'),
    path('M13 12C13 7.5 16 5 20 6L20 9C18 8.7 16.5 10 16.5 12'),
    path('M6.5 16L17.5 16'),
  ],
  'buffalo-wing': (p) => [
    path('M10 11C13 6.5 17.5 6 19.5 9S19.5 17 15.5 18.5S7.5 19 8.5 16Z'),
    path('M8.5 16L6 18.5'),
    round(4.5, 18, 1.5, p),
    round(7, 20, 1.5, p),
    path('M7 10.5C4 10 3 7 5 4.5C5 6 6 6.5 6.8 6.5C6.5 4 8 3 9 2.5C8.5 5 11 5.5 11 7.5'),
  ],
  'apple-pie': () => [
    path('M2.5 12.5L21.5 12.5L19 17.5A2 2 0 0 1 17.2 18.5L6.8 18.5A2 2 0 0 1 5 17.5Z'),
    path('M4 12.5C4 8 7.5 5 12 5S20 8 20 12.5'),
    path('M8 9.5L10 10.5'),
    path('M14 10.5L16 9.5'),
    path('M12 8L12 9.5'),
  ],
  sundae: (p) => [
    path('M5 11L19 11C19 15 16 17.5 12 17.5S5 15 5 11Z'),
    path('M12 17.5L12 21'),
    path('M8 21L16 21'),
    path('M7 11C5.5 7 8.5 5 12 6C15.5 5 18.5 7 17 11'),
    round(12, 4, 1.5, p),
  ],
  milkshake: (p) => [
    path('M6 10L18 10L16.4 20A1.5 1.5 0 0 1 14.9 21.3L9.1 21.3A1.5 1.5 0 0 1 7.6 20Z'),
    path('M6 10C5.5 7.5 7.5 6 9.5 6.5C10 4 14 4 14.5 6.5C16.5 6 18.5 7.5 18 10'),
    pline(
      [
        [14.27, 5.85],
        [16, 2.5],
        [19, 2.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M6.65 14L17.35 14'),
  ],
  'banana-split': (p) => [
    path('M2.5 15L21.5 15C20.5 18 18 20 14.5 20L9.5 20C6 20 3.5 18 2.5 15Z'),
    path('M7 15C5.5 12.5 7 10 9.5 10.5C10 7.5 14 7.5 14.5 10.5C17 10 18.5 12.5 17 15'),
    round(12, 6, 1.5, p),
    path('M4.5 15C2.5 12 2.5 8 4 5.5C4.5 8.5 6 10.5 8.5 11.5'),
    path('M19.5 15C21.5 12 21.5 8 20 5.5C19.5 8.5 18 10.5 15.5 11.5'),
  ],
  'pancake-syrup-bottle': (p) => [
    path(
      'M8.5 6.5C6 8.5 5 10 5 13L5 19.5A1.5 1.5 0 0 0 6.5 21L15.5 21A1.5 1.5 0 0 0 17 19.5L17 13C17 10 16 8.5 13.5 6.5Z',
    ),
    rect(8, 3, 6, 3.5, R(1, p, 1.75)),
    path('M14 4.5C18 4.5 20 7 18 11.5L16.79 10.93'),
    path('M11 11.5C13 14 13.5 15 13.5 16A2.5 2.5 0 0 1 8.5 16C8.5 15 9 14 11 11.5Z'),
  ],
  'bacon-strip': () => [
    path(
      'M2.86 15.1C3.23 10.88 5.14 9.27 9.75 9.32S16.27 7.76 16.64 3.53L21.14 8.9C20.77 13.12 18.86 14.73 14.25 14.68S7.73 16.24 7.36 20.47Z',
    ),
    path('M5.11 17.79C5.48 13.56 7.39 11.95 12 12S18.52 10.44 18.89 6.21'),
  ],
  'fried-egg': (p) => [
    path(
      'M4 9C5 5 10 2 14 3.5C16 4.5 15.5 6.5 17.5 7.5C20.5 9 21.5 12.5 20 15.5S16 18 14 19.5S9 21.5 7 20S5.5 17 4 15.5S3.2 12.5 4 9Z',
    ),
    round(12, 12, 3.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'club-sandwich': P(5, ['press'], press([3, 4], [14.5, 12], 1)),
  'mac-and-cheese': P(4, ['lift'], lift([1, 2], [12.23, 12], 1)),
  'buffalo-wing': P(5, ['rattle'], rattle(ALL, [11.64, 12], 1)),
  'apple-pie': P(5, ['boil'], rattle([2, 3, 4], [12, 9.25], 0.8)),
  sundae: P(5, ['pop'], pop([3, 4], [12, 11], 0.1)),
  milkshake: P(4, ['swing'], swing(2, [14, 6], 8)),
  'banana-split': P(5, ['lift'], lift([1, 2], [12, 15], 1)),
  'pancake-syrup-bottle': P(4, ['swing'], swing(ALL, [11.89, 21], 8)),
  'bacon-strip': P(2, ['rattle'], rattle(ALL, [12, 12], 1)),
  'fried-egg': P(2, ['pop'], pop(1, [12, 12], 0.12)),
}
