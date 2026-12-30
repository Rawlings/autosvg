// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  woodpecker: 'animals',
  toucan: 'animals',
  hornbill: 'animals',
  macaw: 'animals',
  cockatoo: 'animals',
  peacock: 'animals',
}

export const recipes: Record<string, Recipe> = {
  woodpecker: () => [
    path('M19 2.5L19 21.5'),
    path(
      'M14 7C13 4.5 11 4 9.5 4.5C7.5 5.2 7 7 7.5 9C6 11.5 6 14.5 9 17C11.4 19 15.5 19 19 19.5C14.5 16 14.5 11.5 14 9L19 8L14 7z',
    ),
    path('M9.5 4.5L5.5 3L7.3 7'),
    dot(11, 7.5),
    path('M7.08 9.81C9.5 11 11 13 11.5 15.5'),
  ],
  toucan: () => [
    path(
      'M10 9C10 5.5 12 3.5 15 3.5C18 3.5 19.5 6 19.5 9C19.5 11.5 19.5 14 20 16L21 20.5L16.5 17.5C14.7 16.5 10 14 10 9z',
    ),
    path('M10.4 6.54C6 5 3 8 2.5 14C5.5 11.5 8 11.5 10.6 11.95'),
    dot(14.5, 7.5),
    path('M7 17.5L16.5 17.5'),
  ],
  hornbill: () => [
    path('M11 10C11 7.5 13 6 15 6C17.5 6 19 8 19 10.5C19 13 19.5 16 21 19.5C17 18.5 11 16 11 10z'),
    path('M11.2 8.5C7 7.5 3.5 10 2.5 15.5C5.5 13 8.5 12.5 11.3 12.5'),
    path('M14 6.2C11.5 3 6.5 3.5 3.5 7.5C6 7 8.5 8 8.97 8.3'),
    dot(15, 9.5),
  ],
  macaw: () => [
    path(
      'M10 7C10 4.5 11.8 2.8 14 2.8C16.5 2.8 18 4.8 17.8 7.5C17.6 10 15 11 15.5 13.5L17 21.5L12.5 14C10.7 11 10 10 10 7z',
    ),
    path('M10.37 5.16C7.5 4.5 5.5 6.5 6 10C7 8.5 8.5 8.5 10.14 8.98'),
    dot(13.5, 6),
    path('M5.5 14L12.5 14'),
  ],
  cockatoo: () => [
    path('M10 12C10 9 12 7 14 7C16.5 7 18 9 18 11.5C18 14 18.5 17 20 21C16 21 13 20 11.5 17.5C10.5 16 10 14.5 10 12z'),
    path('M10.17 10.54C7.5 10 6 11.5 6.5 15C7.5 13.5 8.5 13.5 10.2 14'),
    path('M13 7.2C11 5 8 4 4.5 4.5C6 6.5 8 7.5 10.89 8.86'),
    path('M14 7C14 4.5 12 2.8 9.5 2.5'),
    path('M15.5 7.2C17 5 17 3.5 16 2.5'),
    dot(14, 11),
  ],
  peacock: () => [
    path('M8.55 16.91C5 17 2.5 14.5 2.5 11C2.5 6.5 7 3 12 3C17 3 21.5 6.5 21.5 11C21.5 14.5 19 17 15.45 16.91'),
    path(
      'M12 10C13 10 13.5 10.8 13.5 11.8C13.5 13 13 13.5 13 14.5C14.5 15 15.5 16 15.5 17.5C15.5 19.5 14 20 12 20C10 20 8.5 19.5 8.5 17.5C8.5 16 9.5 15 11 14.5C11 13.5 10.5 13 10.5 11.8C10.5 10.8 11 10 12 10z',
    ),
    dot(6.5, 11),
    dot(9, 7),
    dot(15, 7),
    dot(17.5, 11),
    path('M11 20L11 21.5'),
    path('M13 20L13 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  woodpecker: P(5, ['peck'], swing([1, 2, 3, 4], [15, 18], 8)),
  toucan: P(4, ['nod'], swing([0, 1, 2], [15, 17], -6)),
  hornbill: P(4, ['nod'], swing(ALL, [16, 17], -6)),
  macaw: P(4, ['nod'], swing([0, 1, 2], [13, 14], 6)),
  cockatoo: P(6, ['flare'], swing([2, 3, 4], [14, 8], -10)),
  peacock: P(8, ['flare'], pop([0, 2, 3, 4, 5], [12, 17], 0.1)),
}
