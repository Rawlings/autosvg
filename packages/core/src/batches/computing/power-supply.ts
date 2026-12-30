// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, press } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'power-supply': 'computing',
  'game-console': 'computing',
  'card-slot': 'computing',
  'laptop-stand': 'computing',
}

export const recipes: Record<string, Recipe> = {
  'power-supply': (p) => [
    rect(6, 6.5, 12, 10, R(2.5, p, 5)),
    path('M9.5 2.5L9.5 6.5'),
    path('M14.5 2.5L14.5 6.5'),
    path('M12.7 8.5L9.8 11.9L12 11.9L11.3 14.6L14.2 11.1L12 11.1Z'),
    path('M12 16.5v5'),
  ],
  'game-console': (p) => [
    rect(3.5, 3, 17, 6.5, R(2, p, 3.25)),
    path('M7 6.25L12.5 6.25'),
    dot(17, 6.5),
    path(
      'M8 13L16 13C19.5 13 21.5 21 18.5 21C16.8 21 16.5 18.5 15 18.5L9 18.5C7.5 18.5 7.2 21 5.5 21C2.5 21 4.5 13 8 13Z',
    ),
    path('M8.8 14.5L8.8 17.5'),
    path('M7.3 16L10.3 16'),
  ],
  'card-slot': (p) => [
    path('M7 13.5L7 4.5A1.5 1.5 0 0 1 8.5 3L14 3L17 6L17 13.5'),
    path('M10 6.5L10 9'),
    path('M13 6.5L13 9'),
    rect(2.5, 13.5, 19, 6.5, R(3.25, p, 3.25)),
    path('M6 16.75L18 16.75'),
  ],
  'laptop-stand': (p) => [
    rect(5.5, 3, 13, 9, R(1.5, p, 4.5)),
    path('M3 12L21 12'),
    path('M7 12L17 20.5'),
    path('M17 12L7 20.5'),
    path('M4.5 20.5L19.5 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'power-supply': P(5, ['press'], press([0, 1, 2, 3], [12, 9.5], 1.2)),
  'game-console': P(6, ['press'], press([3, 4, 5], [12, 17], 1)),
  'card-slot': P(5, ['press'], press([0, 1, 2], [12, 8.25], 1.2)),
  'laptop-stand': P(5, ['lift'], lift([0, 1], [12, 7.5], 1)),
}
