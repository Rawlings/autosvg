// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'closet-rail': 'home',
  'hotel-safe': 'home',
  'mini-fridge': 'home',
  'wake-up-clock': 'home',
  headboard: 'home',
  'chaise-longue': 'home',
  ottoman: 'home',
  'writing-desk': 'home',
  'reading-light': 'home',
}

export const recipes: Record<string, Recipe> = {
  'closet-rail': () => [
    path('M2.5 4L21.5 4'),
    path('M12 4L12 9.5'),
    path('M9 8L3 11.5L5 15.5L7.5 14.5L7.5 21L16.5 21L16.5 14.5L19 15.5L21 11.5L15 8C14.5 10 9.5 10 9 8Z'),
  ],
  'hotel-safe': (p) => [
    rect(3, 3.5, 18, 15.5, R(2.5, p, 7.75)),
    round(9, 11, 3, p),
    dot(15, 9),
    dot(17.5, 9),
    dot(15, 13),
    dot(17.5, 13),
    path('M6 19L6 21'),
    path('M18 19L18 21'),
  ],
  'mini-fridge': (p) => [
    rect(5, 3.5, 14, 15.5, R(2, p, 7)),
    path('M5 8.5L19 8.5'),
    path('M8.5 11.5L8.5 15'),
    path('M7.5 19L7.5 21'),
    path('M16.5 19L16.5 21'),
  ],
  'wake-up-clock': (p) => [
    rect(3, 9, 18, 11, R(2.5, p, 5.5)),
    path('M6.5 12.5L9.5 12.5L7.5 16.5'),
    dot(12, 13),
    dot(12, 16),
    rect(14.5, 12.5, 3, 4, R(1, p, 1.5)),
    path('M8 6C10.5 3.5 13.5 3.5 16 6'),
  ],
  headboard: () => [
    path('M3.5 20.5L3.5 9.5C3.5 6.5 7 4.5 12 4.5S20.5 6.5 20.5 9.5L20.5 20.5'),
    path('M3.5 16L20.5 16'),
    dot(8, 9.5),
    dot(12, 9.5),
    dot(16, 9.5),
    dot(10, 12.5),
    dot(14, 12.5),
  ],
  'chaise-longue': () => [
    path('M3 5C5 4 7 5 7.5 7L8.5 11.5L19 11.5C22 11.5 22 16.5 19 16.5L6.5 16.5C5.5 16.5 4.7 15.7 4.5 14.8Z'),
    path('M6 16.5L5 19.5'),
    path('M19 16.5L20 19.5'),
  ],
  ottoman: () => [
    path('M3.5 8C3.5 4 20.5 4 20.5 8L20.5 15C20.5 17.5 3.5 17.5 3.5 15Z'),
    path('M3.5 8C3.5 11.5 20.5 11.5 20.5 8'),
    dot(12, 8),
    path('M6.12 16.4L5.5 19.5'),
    path('M17.88 16.4L18.5 19.5'),
  ],
  'writing-desk': (p) => [
    path('M2.5 10.5L21.5 10.5'),
    path('M4 10.5L4 20.5'),
    path('M20 10.5L20 20.5'),
    rect(12.5, 10.5, 7.5, 4.5, R(1, p, 2.25)),
    path('M15.5 12.8L17 12.8'),
    rect(6, 7, 4, 3.5, R(1, p, 1.75)),
    path('M8 7L12 3'),
  ],
  'reading-light': () => [
    path('M3 14C6 12.5 9 12.5 12 14.5C15 12.5 18 12.5 21 14L21 20C18 18.5 15 18.5 12 20.5C9 18.5 6 18.5 3 20Z'),
    path('M12 14.5L12 20.5'),
    path('M19.5 13.39L19.5 7C19.5 3.5 15.5 2 12.5 4'),
    path('M12.5 4L9 6.5L12.5 10L15 6.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'closet-rail': P(3, ['swing'], swing([1, 2], [12, 4], 7)),
  'hotel-safe': P(8, ['pop'], pop(1, [9, 11], 0.12)),
  'mini-fridge': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'wake-up-clock': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  headboard: P(7, ['pop'], pop(ALL, [12, 20.5], 0.08)),
  'chaise-longue': P(3, ['lift'], lift(ALL, [12.13, 19.5], 0.8)),
  ottoman: P(5, ['press'], press(ALL, [12, 19.5], 0.8)),
  'writing-desk': P(7, ['lift'], lift(6, [10, 7], 1)),
  'reading-light': P(4, ['swing'], swing([2, 3], [19.5, 13.5], -5)),
}
