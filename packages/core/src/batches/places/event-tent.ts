// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, P, type PoseSpec } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'event-tent': 'places',
  'stage-platform': 'places',
}

export const recipes: Record<string, Recipe> = {
  'event-tent': () => [
    path(
      'M12 5L2.5 11C3.5 12.8 6.2 12.8 7.25 11C8.25 12.8 10.95 12.8 12 11C13 12.8 15.7 12.8 16.75 11C17.75 12.8 20.45 12.8 21.5 11Z',
    ),
    path('M4.88 12.35L4.88 21M19.13 12.35L19.13 21'),
    path('M12 5L12 2.5L15.5 2.5L14.5 3.75L15.5 5L12 5Z'),
    path('M9.5 21C9.5 18 11 16 12 15C13 16 14.5 18 14.5 21'),
  ],
  'stage-platform': (p) => [
    rect(2.5, 14.5, 19, 3.5, R(0.75, p, 1.75)),
    path('M5 18L5 21'),
    path('M19 18L19 21'),
    path('M12 14.5L12 8.5'),
    round(12, 6.5, 2, p),
    path('M3.5 3.5L7 7.5M20.5 3.5L17 7.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'event-tent': P(4, ['flicker'], flicker(2, [12, 3.5])),
  'stage-platform': P(6, ['flicker'], flicker(5, [12, 5.5])),
}
