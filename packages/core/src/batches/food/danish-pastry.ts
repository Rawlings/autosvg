// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'danish-pastry': 'food',
  meringue: 'food',
  'pretzel-roll': 'food',
  'wreath-bread': 'food',
}

export const recipes: Record<string, Recipe> = {
  'danish-pastry': (p) => [
    path(
      'M12 3.5C14 3.5 14.5 5 16 5.6S19.3 5.7 19.9 7.5C20.5 9 19.5 10 19.5 12S20.5 15 19.9 16.5C19.3 18.3 17.5 17.8 16 18.4S14 20.5 12 20.5S9.5 19 8 18.4S4.7 18.3 4.1 16.5C3.5 15 4.5 14 4.5 12S3.5 9 4.1 7.5C4.7 5.7 6.5 6.2 8 5.6S10 3.5 12 3.5Z',
    ),
    round(12, 12, 3, p),
    path('M12 9c2-2 5-1 6 .5'),
    path('M12 15c-2 2-5 1-6-.5'),
  ],
  meringue: () => [
    path(
      'M4.5 17C4.5 15 6 13.5 7.5 13C6.5 10 9.5 8 12 8C13.5 6.5 13 4.5 11.5 3.5C15 3.5 17 6 16.5 9C19 10 19.5 12 18.5 13C19.5 13.8 19.5 15 19.5 17C19.5 18.8 18 20 16.5 20L7.5 20C5.7 20 4.5 18.8 4.5 17Z',
    ),
    path('M7.5 13C10 14.5 14.5 14.5 16.5 12'),
    path('M9.55 8.6C11 9.5 14 9.5 16.57 7.99'),
  ],
  'pretzel-roll': () => [
    path('M3 15C3 10 7 6 12 6S21 10 21 15C21 17 19.5 18 17.5 18L6.5 18C4.5 18 3 17 3 15Z'),
    path('M8.5 9.5C11 10.5 13.5 13 15 15.5'),
    path('M15.5 9.5C13 10.5 10.5 13 9 15.5'),
    dot(6, 14.5),
    dot(18, 14.5),
  ],
  'wreath-bread': (p) => [
    path(
      'M12 3C14.5 3 15.5 4.5 16.5 5.5S19 6.5 20 8S20.5 10.5 20.5 12S20 15 19 16.5S17.5 19 16 19.5S13.5 21 12 21S9.5 20 8 19.5S6 18 5 16.5S3.5 13.5 3.5 12S3 9.5 4 8S6.5 6.5 7.5 5.5S9.5 3 12 3Z',
    ),
    round(12, 12, 3.5, p),
    path('M12 3L12 8.5'),
    path('M20.19 14.06L15.5 12.8'),
    path('M3.81 14.06L8.5 12.8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'danish-pastry': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  meringue: P(3, ['wobble'], swing(ALL, [12, 20], 5)),
  'pretzel-roll': P(5, ['press'], press(ALL, [12, 18], 1)),
  'wreath-bread': P(5, ['wobble'], swing(ALL, [12, 12], 15)),
}
