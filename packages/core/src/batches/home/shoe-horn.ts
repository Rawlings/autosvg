// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shoe-horn': 'home',
  'privacy-latch': 'home',
}

export const recipes: Record<string, Recipe> = {
  'shoe-horn': (p) => [
    path(
      'M15.47 4.85C17.2 2.78 20.27 5.35 18.53 7.42L14.03 12.79C14.28 15.6 13.76 17.78 12.79 18.93C9.9 22.37 2.24 15.95 5.13 12.5C6.1 11.35 8.15 10.46 10.97 10.21Z',
    ),
    round(16, 7.5, 0.5, p),
  ],
  'privacy-latch': (p) => [
    rect(3, 10.5, 11, 8, R(2, p, 4)),
    rect(17, 10.5, 4, 8, R(1.5, p, 2)),
    path('M6 14.5L19 14.5'),
    path('M9 14.5L9 8.5'),
    round(9, 7, 1.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shoe-horn': P(2, ['swing'], swing(ALL, [4.49, 19.91], 7)),
  'privacy-latch': P(5, ['swing'], swing([3, 4], [9, 14.5], 12)),
}
