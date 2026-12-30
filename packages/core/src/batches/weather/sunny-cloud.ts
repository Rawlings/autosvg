// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, lift, on, P, type PoseSpec, pop, stagger, wave } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sunny-cloud': 'weather',
  'cloud-rain': 'weather',
  'cloud-snow': 'weather',
  'cloud-lightning': 'weather',
  'cloud-hail': 'weather',
  'cloud-drizzle': 'weather',
  'cloud-fog': 'weather',
  'cloud-wind': 'weather',
  'moon-cloud': 'weather',
  'moon-stars': 'weather',
}

export const recipes: Record<string, Recipe> = {
  'sunny-cloud': () => [
    path(
      'M7 20.5C4.8 20.5 3 19 3 17C3 15.2 4.2 14 6 13.7C6.2 11.4 8.2 10 10.8 10C13.2 10 15 11.3 15.5 13.2C17.8 13.2 19.5 14.7 19.5 16.8C19.5 19 17.8 20.5 15.5 20.5Z',
    ),
    path('M12.5 8C13 6 14.5 5 16 5C18 5 19.5 6.5 19.5 8.5C19.5 9.7 19 10.7 18 11.2'),
    path('M16 2.5L16 5'),
    path('M21 3.5L18.5 6'),
    path('M21.5 8.5L19.5 8.5'),
  ],
  'cloud-rain': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M8 17L7 20.5'),
    path('M13 17L12 20.5'),
    path('M18 17L17 20.5'),
  ],
  'cloud-snow': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M7.5 16.5L7.5 21.5M5.3 17.75L9.7 20.25M9.7 17.75L5.3 20.25'),
    path('M16.5 16.5L16.5 21.5M14.3 17.75L18.7 20.25M18.7 17.75L14.3 20.25'),
  ],
  'cloud-lightning': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M13 14L9.5 18L14 18L11 21.5'),
  ],
  'cloud-hail': (p) => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    round(7.5, 18, 1, p),
    round(12, 20, 1, p),
    round(16.5, 18, 1, p),
  ],
  'cloud-drizzle': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M10 17L9.5 18.5'),
    path('M15 17L14.5 18.5'),
    path('M7.5 20L7 21.5'),
    path('M12.5 20L12 21.5'),
    path('M17.5 20L17 21.5'),
  ],
  'cloud-fog': () => [
    path(
      'M7 14C4.8 14 3 12.5 3 10.5C3 8.7 4.2 7.5 6 7.2C6.2 4.7 8.5 3 11.5 3C14.2 3 16.3 4.6 16.8 6.8C19.3 6.8 21 8.2 21 10.4C21 12.5 19.3 14 17 14Z',
    ),
    path('M4 17.5L14 17.5'),
    path('M17 17.5L20 17.5'),
    path('M7 21L19 21'),
  ],
  'cloud-wind': () => [
    path(
      'M6.5 11C4.5 11 3 9.7 3 8C3 6.5 4 5.5 5.5 5.3C5.8 3.8 7.3 2.5 9.5 2.5C11.7 2.5 13.2 3.8 13.5 5.5C15.2 5.5 16.5 6.7 16.5 8.2C16.5 9.8 15.2 11 13.5 11Z',
    ),
    path('M3 15L16.5 15C19 15 19 11.8 17 12'),
    path('M3 18.5L18.5 18.5C21.5 18.5 21.5 22 18.5 21'),
  ],
  'moon-cloud': () => [
    path(
      'M7 20.5C4.8 20.5 3 19 3 17C3 15.2 4.2 14 6 13.7C6.2 11.4 8.2 10 10.8 10C13.2 10 15 11.3 15.5 13.2C17.8 13.2 19.5 14.7 19.5 16.8C19.5 19 17.8 20.5 15.5 20.5Z',
    ),
    path('M11 7C11 5 12 3.5 13.5 3C13 6.5 16 10 21 9C20.5 10.5 19.5 11.5 18 12'),
  ],
  'moon-stars': () => [
    path('M10 5C5 5.5 2.5 9 2.5 13C2.5 17.5 6.3 21 10.5 21C14.5 21 17.5 18.5 18.5 15C12.5 16.5 8 11 10 5Z'),
    path('M16.5 3L16.5 8M14 5.5L19 5.5'),
    path('M20 10L20 13M18.5 11.5L21.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sunny-cloud': P(5, ['bob'], lift(0, [11.25, 15.25], 1), pop([1, 2, 3, 4], [16, 8.5], 0.08)),
  'cloud-rain': P(4, ['drip'], ...stagger([1, 2, 3], { x: -0.5, y: 1.5 })),
  'cloud-snow': P(3, ['drift'], ...stagger([1, 2], { x: 0, y: 1.5 })),
  'cloud-lightning': P(2, ['flicker'], flicker(1, [11.75, 14])),
  'cloud-hail': P(4, ['drip'], ...stagger([1, 2, 3], { x: 0, y: 1.5 })),
  'cloud-drizzle': P(6, ['drip'], lift([1, 2, 3, 4, 5], [12.25, 19.25], 1)),
  'cloud-fog': P(4, ['drift'], lift([1, 2], [12, 17.5], 1), on(3, [13, 21], wave(1, { n: 1, x: 1 }))),
  'cloud-wind': P(3, ['drift'], lift([1, 2], [11.88, 16.59], 1)),
  'moon-cloud': P(2, ['bob'], lift(0, [11.25, 15.25], 1)),
  'moon-stars': P(3, ['twinkle'], pop(1, [16.5, 5.5], 0.2), pop(2, [20, 11.5], 0.1)),
}
