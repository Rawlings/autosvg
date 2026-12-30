// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, wave } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sail-hotel': 'places',
  'taj-mahal': 'places',
  'hawa-mahal': 'places',
  'lotus-temple': 'places',
  'golden-temple': 'places',
  'angkor-wat': 'places',
  'great-wall': 'places',
  'forbidden-city': 'places',
  'temple-of-heaven': 'places',
  'pearl-tower': 'places',
}

export const recipes: Record<string, Recipe> = {
  'sail-hotel': () => [
    path('M8 19L8 2.5C14 5 18 10.5 18 19Z'),
    path('M8 5L6 19h2'),
    path('M8 9L15.41 9M8 14L17.5 14'),
    path('M2 21.5C3.7 20.5 5.3 20.5 7 21.5S10.3 22.5 12 21.5S15.3 20.5 17 21.5S20.3 22.5 22 21.5'),
  ],
  'taj-mahal': () => [
    path('M9 11C7.5 9.5 7.5 7 10 5.5C11 4.9 12 4 12 3C12 4 13 4.9 14 5.5C16.5 7 16.5 9.5 15 11Z'),
    path(
      'M7.5 20.5L7.5 11L16.5 11L16.5 20.5M10.5 20L10.5 16.5C10.5 15.5 11.2 14.8 12 14.3C12.8 14.8 13.5 15.5 13.5 16.5L13.5 20.5',
    ),
    path('M3.5 20.5L3.5 8M20.5 20L20.5 8'),
    dot(3.5, 7.5),
    dot(20.5, 7.5),
    path('M2 20.5L22 20.5'),
  ],
  'hawa-mahal': () => [
    path('M3 21v-7h3v-4h3V7l3-3 3 3v3h3v4h3v7z'),
    path('M6 14h12M9 10h6'),
    path('M7 18v-.8a1 1 0 0 1 2 0v.8M11 18v-.8a1 1 0 0 1 2 0v.8M15 18v-.8a1 1 0 0 1 2 0v.8'),
    path('M12 4V2'),
  ],
  'lotus-temple': () => [
    path('M12 3C15 6.5 16.5 10.5 15 16L9 16C7.5 10.5 9 6.5 12 3Z'),
    path('M9.5 16C6 15 4.5 12 5 7.5C7.5 8.5 9 10 9.8 12M14.5 16C18 15 19.5 12 19 7.5C16.5 8.5 15 10 14.2 12'),
    path(
      'M7 16.5C4 16.5 2.5 15 2 12.5C4 12.5 5 12.8 5.95 13.41M17 16.5C20 16.5 21.5 15 22 12.5C20 12.5 19 12.8 18.05 13.41',
    ),
    path('M3 19L21 19'),
    path('M7 21.5L17 21.5'),
  ],
  'golden-temple': (p) => [
    path('M9 9C8 5.5 10 4 12 3.5C14 4 16 5.5 15 9Z'),
    path('M12 3.5L12 2'),
    rect(7, 9, 10, 3.5, R(0.5, p, 1.75)),
    rect(5, 12.5, 14, 5, R(0.5, p, 2.5)),
    path('M10.5 17.5L10.5 16A1.5 1.5 0 0 1 13.5 16L13.5 17.5'),
    path('M3 20.5L21 20.5M7 22L17 22'),
  ],
  'angkor-wat': () => [
    path('M10 17v-6c0-4 2-6 2-8 0 2 2 4 2 8v6'),
    path(
      'M5 17L5 13C5 10.5 6.5 9 6.5 7.5C6.5 9 8 10.5 8 13L8 17M16 17L16 13C16 10.5 17.5 9 17.5 7.5C17.5 9 19 10.5 19 13L19 17',
    ),
    path('M2.5 21L2.5 17L21.5 17L21.5 21'),
    path('M10 21v-2h4v2M10 11h4'),
    path('M2.5 21L21.5 21'),
  ],
  'great-wall': () => [
    path('M2 14C5 13 7 10 10 9.5M2 19C6 18 8 14.5 11 14.5S16 16 22 14.5'),
    path('M10 14.66L10 6.5L12 6.5L12 8L13 8L13 6.5L15 6.5L15 15'),
    path('M15 9C17 9 19 8 22 5M2 14L2 19M22 5L22 14.5'),
    path('M12 14.56L12 13A0.8 0.8 0 0 1 13.6 13L13.6 14.8'),
  ],
  'forbidden-city': () => [
    path('M7 7C8 6.7 8.5 5.5 8.8 4L15.2 4C15.5 5.5 16 6.7 17 7Z'),
    path('M3 13C4.5 12.5 5.5 11.5 6 10L18 10C18.5 11.5 19.5 12.5 21 13Z'),
    path('M9 7v3M15 7v3'),
    path('M5 13L5 21L19 21L19 13M10 21L10 17.5A2 2 0 0 1 14 17.5L14 21'),
    path('M2 21L22 21'),
  ],
  'temple-of-heaven': () => [
    path('M12 2.5L12 4'),
    path('M8 8C10 7.2 11 5.8 12 4C13 5.8 14 7.2 16 8Z'),
    path('M6 12.5C7.5 12 8.5 11 9 9.5L15 9.5C15.5 11 16.5 12 18 12.5Z'),
    path('M4 17C5.5 16.5 6.5 15.5 7 14L17 14C17.5 15.5 18.5 16.5 20 17Z'),
    path('M8 17L8 21M16 17L16 21M12 17L12 21'),
    path('M3 21L21 21'),
  ],
  'pearl-tower': (p) => [
    round(12, 14, 3.5, p),
    round(12, 6.5, 2, p),
    path('M12 4.5L12 1.5M11 8.5L11 10.7M13 8.5L13 10.7'),
    path('M10.06 16.91L7 21.5M14 17L17 21.5M12 17.5L12 21.5'),
    path('M4 21.5L20 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sail-hotel': P(4, ['bob'], on(3, [12, 21.5], wave(1, { n: 2, x: 1 }))),
  'taj-mahal': P(6, ['pop'], pop(0, [12, 11], 0.1)),
  'hawa-mahal': P(4, ['pop'], pop(ALL, [12, 21], 0.08)),
  'lotus-temple': P(5, ['pop'], pop([0, 1, 2], [12, 16.5], 0.08)),
  'golden-temple': P(6, ['bob'], on(5, [12, 21.25], wave(1, { n: 2, x: 1 }))),
  'angkor-wat': P(5, ['lift'], lift(0, [12, 17], 1)),
  'great-wall': P(4, ['lift'], lift(1, [12.5, 15], 0.8)),
  'forbidden-city': P(5, ['pop'], pop([0, 1], [12, 13], 0.08)),
  'temple-of-heaven': P(6, ['pop'], pop([0, 1], [12, 8], 0.1)),
  'pearl-tower': P(5, ['pop'], pop(1, [12, 6.5], 0.15)),
}
