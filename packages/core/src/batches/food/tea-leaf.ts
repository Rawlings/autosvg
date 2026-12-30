// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tea-leaf': 'food',
  'chamomile-flower': 'food',
  'hibiscus-flower': 'food',
  'dried-citrus-wheel': 'food',
}

export const recipes: Record<string, Recipe> = {
  'tea-leaf': () => [
    path('M12 2.5C14.5 5 14.5 8 12 11C9.5 8 9.5 5 12 2.5Z'),
    path('M12 18.5C7 19 3.5 15.5 3 10.5C8 10.5 11.5 13.5 12 18.5Z'),
    path('M12 18.5C17 19 20.5 15.5 21 10.5C16 10.5 12.5 13.5 12 18.5Z'),
    path('M12 11L12 21.5'),
  ],
  'chamomile-flower': () => [
    path('M8 9C8 2.5 16 2.5 16 9Z'),
    path('M8.5 9C5 9 3 11.5 3 14C6 15 8.5 12.5 9.8 9'),
    path('M10.8 9C9.5 12.5 10 15.5 12 15.5S14.5 12.5 13.2 9'),
    path('M15.5 9C19 9 21 11.5 21 14C18 15 15.5 12.5 14.2 9'),
    path('M12 15.5L12 20'),
  ],
  'hibiscus-flower': () => [
    path(
      'M11 13.5C8 8.5 9 5 11.5 5.5C14 6 13.5 9.5 11 13.5C14 9.5 19 9 19.5 12C20 14.5 16 15 11 13.5C16.5 14.5 18 19 15.5 20.5C13 22 11.5 18.5 11 13.5C11 18.5 8.5 22 6 20.5C3.5 19 6 15 11 13.5C6 14.5 2.5 13 3 10.5C3.5 7.5 8 8.5 11 13.5Z',
    ),
    path('M11 13.5L19 5.5'),
    dot(19.5, 3.5),
    dot(21, 6.5),
  ],
  'dried-citrus-wheel': (p) => [
    path(
      'M12 2.4C13.8 2.4 14.64 3.83 16.2 4.73C17.76 5.63 19.41 5.64 20.31 7.2C21.21 8.76 20.4 10.2 20.4 12C20.4 13.8 21.21 15.24 20.31 16.8C19.41 18.36 17.76 18.37 16.2 19.27C14.64 20.17 13.8 21.6 12 21.6C10.2 21.6 9.36 20.17 7.8 19.27C6.24 18.37 4.59 18.36 3.69 16.8C2.79 15.24 3.6 13.8 3.6 12C3.6 10.2 2.79 8.76 3.69 7.2C4.59 5.64 6.24 5.63 7.8 4.73C9.36 3.83 10.2 2.4 12 2.4Z',
    ),
    round(12, 12, 6, p),
    path('M12 6L12 18'),
    path('M6.81 8.99L17.19 15.01'),
    path('M6.81 15.01L17.19 8.99'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tea-leaf': P(4, ['swing'], swing(ALL, [12, 21.5], 6)),
  'chamomile-flower': P(5, ['swing'], swing(ALL, [12, 20], 6)),
  'hibiscus-flower': P(4, ['pop'], pop(ALL, [12.23, 11.93], 0.1)),
  'dried-citrus-wheel': P(5, ['swing'], swing(ALL, [12, 12], 30)),
}
