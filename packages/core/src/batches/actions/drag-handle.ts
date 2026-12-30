// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'drag-handle': 'actions',
  'pinch-gesture': 'actions',
  'swipe-gesture': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'drag-handle': (p) => [
    round(8.5, 4.5, 1.5, p),
    round(15.5, 4.5, 1.5, p),
    round(8.5, 12, 1.5, p),
    round(15.5, 12, 1.5, p),
    round(8.5, 19.5, 1.5, p),
    round(15.5, 19.5, 1.5, p),
  ],
  'pinch-gesture': () => [
    path(
      'M10 16L10 9.5C10 8.7 10.7 8 11.5 8S13 8.7 13 9.5L13 13L17 13.9C18.2 14.2 18.8 15.1 18.6 16.3L18.1 19.3C17.9 20.3 17.1 21 16 21L12 21C11.2 21 10.5 20.6 10 20L6.5 16.5C5.8 15.8 6 15 6.7 14.6S8.1 14.3 8.7 14.8Z',
    ),
    path('M3 4.5L8.5 4.5M6.5 2.5L8.5 4.5L6.5 6.5'),
    path('M20 4.5L14.5 4.5M16.5 2.5L14.5 4.5L16.5 6.5'),
  ],
  'swipe-gesture': () => [
    path(
      'M10 16L10 9.5C10 8.7 10.7 8 11.5 8S13 8.7 13 9.5L13 13L17 13.9C18.2 14.2 18.8 15.1 18.6 16.3L18.1 19.3C17.9 20.3 17.1 21 16 21L12 21C11.2 21 10.5 20.6 10 20L6.5 16.5C5.8 15.8 6 15 6.7 14.6S8.1 14.3 8.7 14.8Z',
    ),
    path('M5 4.5L19 4.5'),
    path('M16.5 2.5L19 4.5L16.5 6.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'drag-handle': P(6, ['grab'], lift(ALL, [12, 12], 1)),
  'pinch-gesture': P(3, ['pinch'], rattle(1, [5.75, 4.5], 1)),
  'swipe-gesture': P(3, ['swipe'], swing(0, [12.35, 21], 8)),
}
