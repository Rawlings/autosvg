// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  poppy: 'nature',
  dahlia: 'nature',
  chrysanthemum: 'nature',
  gerbera: 'nature',
  marigold: 'nature',
  'violet-flower': 'nature',
  snapdragon: 'nature',
  gladiolus: 'nature',
  ranunculus: 'nature',
  freesia: 'nature',
}

export const recipes: Record<string, Recipe> = {
  poppy: () => [
    path('M3.5 4.5C6 3.5 8 5.5 10 3.5C11 5 13 5 14 3.5C16 5.5 18 3.5 20.5 4.5C20.5 10 17 14 12 14S3.5 10 3.5 4.5Z'),
    path('M3.5 4.5C7.5 4.5 11.5 8.5 12 14M20.5 4.5C16.5 4.5 12.5 8.5 12 14'),
    path('M12 14L12 20.5'),
    path('M12 19C9.5 19 7.5 18 6.5 16'),
  ],
  dahlia: (p) => [
    path(
      'M12 2.5Q14.2 3.5 14.7 5.5Q17 4.5 18.7 5.3Q19.5 7 18.5 9.3Q20.5 9.8 21.5 12Q20.5 14.2 18.5 14.7Q19.5 17 18.7 18.7Q17 19.5 14.7 18.5Q14.2 20.5 12 21.5Q9.8 20.5 9.3 18.5Q7 19.5 5.3 18.7Q4.5 17 5.5 14.7Q3.5 14.2 2.5 12Q3.5 9.8 5.5 9.3Q4.5 7 5.3 5.3Q7 4.5 9.3 5.5Q9.8 3.5 12 2.5Z',
    ),
    path(
      'M12 6.5Q13.8 7.5 13.8 9.2Q16 8.8 17.5 12Q16 15.2 13.8 14.8Q13.8 16.5 12 17.5Q10.2 16.5 10.2 14.8Q8 15.2 6.5 12Q8 8.8 10.2 9.2Q10.2 7.5 12 6.5Z',
    ),
    round(12, 12, 1.5, p),
  ],
  chrysanthemum: () => [
    path(
      'M12 15C7 15 3 13 3 9C5 9 6.5 10 7.5 11C5.5 8 5.5 5 7.5 3.5C9 5 10 6.5 10.5 8C10 5.5 10.5 3.5 12 2.5C13.5 3.5 14 5.5 13.5 8C14 6.5 15 5 16.5 3.5C18.5 5 18.5 8 16.5 11C17.5 10 19 9 21 9C21 13 17 15 12 15Z',
    ),
    path('M12 15C10.5 13 10 11 10.5 8M12 15C13.5 13 14 11 13.5 8'),
    path('M12 15L12 21.5'),
    path('M12 19.5C14 19.5 16 18.5 17 16.5'),
  ],
  gerbera: (p) => [
    round(12, 12, 3.5, p),
    path(
      'M10.5 8.8C9.5 1 14.5 1 13.5 8.8M15.2 10.5C23 9.5 23 14.5 15.2 13.5M13.5 15.2C14.5 23 9.5 23 10.5 15.2M8.8 13.5C1 14.5 1 9.5 8.8 10.5',
    ),
    path(
      'M14.5 9.5C17 3 21 7 14.5 9.5ZM14.5 14.5C21 17 17 21 14.5 14.5ZM9.5 14.5C7 21 3 17 9.5 14.5ZM9.5 9.5C3 7 7 3 9.5 9.5Z',
    ),
  ],
  marigold: () => [
    path(
      'M7 13C4 13 2.5 10 4.5 8.5C3.5 6 6 4 8 5C8.5 2 12 2 12 4C12 2 15.5 2 16 5C18 4 20.5 6 19.5 8.5C21.5 10 20 13 17 13Z',
    ),
    path('M7.5 9.5C8.5 8 10.5 8 11.5 9.5C12.5 8 14.5 8 16 9.5'),
    path('M8 13C8 16 9.5 17 12 17S16 16 16 13'),
    path('M12 17L12 21'),
    path('M12 21C11 19 9 18 6.5 18.5'),
  ],
  'violet-flower': () => [
    path(
      'M10.8 9C6 9 6 2.5 9.5 2.5C11.5 2.5 12 6 12 8.5C12 6 12.5 2.5 14.5 2.5C18 2.5 18 9 13.2 9C18 8 21 12 18.5 13.5C16.5 14.5 14 12.5 13 11C16 14 15 17.5 12 17.5S8 14 11 11C10 12.5 7.5 14.5 5.5 13.5C3 12 6 8 10.8 9Z',
    ),
    dot(12, 10.5),
    path('M12 17.5L12 21.5'),
  ],
  snapdragon: () => [
    path('M12 4L12 21.5'),
    path('M12 2.5C10 3.5 10 5.5 12 6.5C14 5.5 14 3.5 12 2.5Z'),
    path('M12 10C11 7 6 6 5 8.5C4 10.5 5.5 12 7.5 11.5C7 13 10 13.5 12 11.5Z'),
    path('M12 14C13 11 18 10 19 12.5C20 14.5 18.5 16 16.5 15.5C17 17 14 17.5 12 15.5Z'),
    path('M12 18C11 15.5 7 15 6 17C5.5 18.5 7 19.5 8 19C8 20.5 10.5 20.5 12 19.5Z'),
  ],
  gladiolus: () => [
    path('M11 5L11 21.5'),
    path('M11 21.5C8 17 5 11 5 5C8 8.5 10.5 13 11 18'),
    path('M11 7C9.5 5.5 9.5 3.5 11 2.5C12.5 3.5 12.5 5.5 11 7Z'),
    path('M11 12C11 9 14 7 18 7.5C17.5 8.5 17 9 17 10L19 11C17 13.5 14 14 11 12Z'),
    path('M11 18C11 15 14 13.5 17.5 14C17 15 16.5 15.5 16.5 16L18 17.5C16 19.5 13.5 20 11 18Z'),
  ],
  ranunculus: (p) => [
    round(12, 9, 6.5, p),
    path('M12 5.5C15 5.5 16 7.5 15.5 9.5S12.5 13 10 11.5S8 7 10.5 6.5'),
    round(12, 9, 1.5, p),
    path('M12 15.5L12 21.5'),
    path('M12 20C13 17.5 15 16.5 18 17C17.5 19.5 15 20.5 12 20Z'),
  ],
  freesia: () => [
    path('M7 21.5C7 13 10 8 20 7'),
    path('M8 14.5C4.5 13.5 3.5 9 4.5 5.5C5.5 6.5 6.5 6.5 7 6C7.5 7 8.5 7.5 9.5 6.5C11 9.5 10.5 13 8 14.5Z'),
    path('M13 9.8C11.5 8.5 11 6 12 3.5C13 4.5 14 4.5 14.5 3.5C16 5.5 15.5 8 13 9.8Z'),
    path('M17.42 7.38C17 6.3 17.5 4.3 19 3.3C20.5 4.8 21 6.3 20 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  poppy: P(4, ['swing'], swing(ALL, [12, 20.5], 5)),
  dahlia: P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  chrysanthemum: P(4, ['swing'], swing(ALL, [12, 21.5], 5)),
  gerbera: P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  marigold: P(5, ['swing'], swing(ALL, [12, 21], 5)),
  'violet-flower': P(3, ['swing'], swing(ALL, [12, 21.5], 5)),
  snapdragon: P(5, ['swing'], swing(ALL, [12, 21.5], 5)),
  gladiolus: P(5, ['swing'], swing(ALL, [12, 21.5], 4)),
  ranunculus: P(5, ['swing'], swing(ALL, [12, 21.5], 5)),
  freesia: P(4, ['swing'], swing(ALL, [12.33, 21.5], 4)),
}
