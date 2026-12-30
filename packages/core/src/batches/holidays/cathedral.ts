// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cathedral: 'holidays',
  'stained-glass-rose': 'holidays',
  'praying-hands': 'holidays',
  'dove-olive-branch': 'holidays',
  ichthys: 'holidays',
  'om-symbol': 'holidays',
  trishula: 'holidays',
  'lotus-lamp': 'holidays',
  'puja-thali': 'holidays',
  shivling: 'holidays',
}

export const recipes: Record<string, Recipe> = {
  cathedral: (p) => [
    path('M3 21.5L3 9L5.5 3.5L8 9L8 21.5Z'),
    path('M16 21.5L16 9L18.5 3.5L21 9L21 21.5Z'),
    path('M8 11L12 7.5L16 11'),
    round(12, 13.5, 1.5, p),
    path('M10.5 21.5L10.5 19.7C10.5 18.9 11.2 18.2 12 18.2S13.5 18.9 13.5 19.7L13.5 21.5'),
    path('M3 21.5L21 21.5'),
  ],
  'stained-glass-rose': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M17.5 12C19.8 14.2 18 17.6 14.75 16.76C13.9 20 10.1 20 9.25 16.76C6 17.6 4.2 14.2 6.5 12C4.2 9.8 6 6.4 9.25 7.24C10.1 4 13.9 4 14.75 7.24C18 6.4 19.8 9.8 17.5 12Z',
    ),
    path(
      'M17.5 12L21.5 12M14.75 16.76L16.75 20.23M9.25 16.76L7.25 20.23M6.5 12L2.5 12M9.25 7.24L7.25 3.77M14.75 7.24L16.75 3.77',
    ),
    round(12, 12, 1.5, p),
  ],
  'praying-hands': () => [
    path(
      'M12 4.5C11.5 2.8 9.7 3 9.3 4.8L7.8 11.5L4.5 15.5L9 20.5C10.5 20 11.5 18.8 12 17.5C12.5 18.8 13.5 20 15 20.5L19.5 15.5L16.2 11.5L14.7 4.8C14.3 3 12.5 2.8 12 4.5Z',
    ),
    path('M12 4.5L12 17.5'),
    path('M9 14L10.2 9.5'),
    path('M15 14L13.8 9.5'),
  ],
  'dove-olive-branch': () => [
    path(
      'M6 10.5L8 9C8.8 7 12 6.5 13 9L13.5 11C14.5 8 17.5 5.5 21 4.5C21 9.5 19.5 13 16.5 15L21 18.5L16 19.5C10.5 20 8 16.5 8 11.5Z',
    ),
    dot(10.5, 9.5),
    path('M6 10.5C4 12 3 14.5 3 18'),
    path('M3.8 13.5L6 14.5M3 16.5L5.2 18'),
  ],
  ichthys: () => [path('M21 16.5C17 9.5 13 7 9.5 7S3.8 9.5 3 12C3.8 14.5 6 17 9.5 17S17 14.5 21 7.5')],
  'om-symbol': () => [
    path('M4.5 9C5.5 7 10 6.5 10.5 9.2C10.9 11.5 9 13 7 13C9.8 13 12 14.8 11.5 17.5C10.8 21 5.5 21.5 3 18'),
    path('M7 13C10.5 13 12.5 10.5 16 10.5C19 10.5 21 12.5 21 15.3S19 20 17 20S14.2 18.5 14.5 17'),
    path('M13 5.5C13.5 9 19.5 9 20 5.5'),
    dot(16.5, 4),
  ],
  trishula: () => [
    path('M12 6L12 21.5'),
    path('M6 3.5C3.5 7 5 12.5 12 12.5S20.5 7 18 3.5'),
    path('M12 2.5L13.7 5.5L12 8L10.3 5.5Z'),
    path('M9.5 16L14.5 16'),
  ],
  'lotus-lamp': () => [
    path(
      'M12.5 3.5C12.5 5.3 15.2 6.5 15.2 8.8A3.1 3.1 0 0 1 9 8.8C9 7.4 9.7 6.5 10.7 5.8C10.7 6.8 11.1 7.3 11.7 7.5C11.7 6 11.9 4.7 12.5 3.5Z',
    ),
    path('M12 14C14.5 15.6 15.5 18.5 12 21.5C8.5 18.5 9.5 15.6 12 14Z'),
    path('M12 21.5C7 21.5 3 18.8 2.5 14.5C6 14.5 9 15.8 9.74 17.71'),
    path('M12 21.5C17 21.5 21 18.8 21.5 14.5C18 14.5 15 15.8 14.26 17.71'),
  ],
  'puja-thali': (p) => [
    path('M2.5 14.5C2.5 11.5 6.8 9.5 12 9.5S21.5 11.5 21.5 14.5S17.2 20 12 20S2.5 17.5 2.5 14.5Z'),
    path('M9.5 13.5L14.5 13.5C14.5 15 13.5 16 12 16S9.5 15 9.5 13.5Z'),
    path('M12 4C13.2 5.6 13.8 6.6 13.8 7.5A1.8 1.8 0 0 1 10.2 7.5C10.2 6.6 10.8 5.6 12 4Z'),
    round(6, 14.5, 1, p),
    round(18, 14.5, 1, p),
  ],
  shivling: (p) => [
    path('M8 14L8 7.5A4 4.5 0 0 1 16 7.5L16 14'),
    path('M10 8L14 8'),
    path('M10 10.8L14 10.8'),
    poly(
      [
        [2.5, 14],
        [21.5, 14],
        [18, 18],
        [6, 18],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(7.5, 18, 9, 3.5, R(1, p, 1.75)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cathedral: P(6, ['pop'], pop(3, [12, 13.5], 0.2)),
  'stained-glass-rose': P(4, ['pop'], pop([1, 3], [12, 12], 0.1)),
  'praying-hands': P(4, ['lift'], lift(ALL, [12, 20.5], 1)),
  'dove-olive-branch': P(4, ['lift'], lift(ALL, [12, 12.02], 1)),
  ichthys: P(1, ['swing'], swing(ALL, [3, 12], 6)),
  'om-symbol': P(4, ['pop'], pop([2, 3], [16.5, 6], 0.15)),
  trishula: P(4, ['lift'], lift(ALL, [12, 21.5], 1)),
  'lotus-lamp': P(4, ['flicker'], flicker(0, [12.1, 11.9])),
  'puja-thali': P(5, ['flicker'], flicker(2, [12, 9.3])),
  shivling: P(5, ['pop'], pop([1, 2], [12, 9.5], 0.12)),
}
