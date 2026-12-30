// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  seahorse: 'nature',
  starfish: 'nature',
  snail: 'nature',
  butterfly: 'nature',
  ladybug: 'nature',
  dragonfly: 'nature',
  ant: 'nature',
  spider: 'nature',
}

export const recipes: Record<string, Recipe> = {
  seahorse: () => [
    path(
      'M9.5 8L4 8.5L4 6L9.5 5C10.5 3 12.5 2.5 14 3C16.5 3.5 17.5 6 16.5 8C16 9 16 10 17.5 11.5C19.5 14 17.5 17 14 17.5C13.5 19 14.5 20 15.5 19.5S16 18 15 18C15.5 16.5 18.5 17 18 19.5C17.5 21.5 13.5 22 12 20S10.5 16 12.5 13.5C13.5 12 11.5 10 9.5 8Z',
    ),
    path('M17.81 11.94C20.5 12 20.5 15 17.54 15.64'),
    dot(12, 6),
  ],
  starfish: () => [
    path(
      'M12 3C13.5 3 13.5 7.5 15 9C16.5 9.5 21 8.5 21.5 10C22 11.5 17.5 13 17 14.5C16.5 16 19 19.5 17.5 20.5S13.5 17.5 12 17.5S8 21.5 6.5 20.5S7.5 16 7 14.5C6.5 13 2 11.5 2.5 10S7.5 9.5 9 9C10.5 7.5 10.5 3 12 3Z',
    ),
    dot(12, 11),
    dot(10, 13.5),
    dot(14, 13.5),
  ],
  snail: (p) => [
    round(10, 11.5, 6.5, p),
    path('M10 11.5A2 2 0 1 1 12 13.5C9.5 14.5 7.5 13 7.5 11C7.5 8.5 9.5 8 11 8'),
    path('M3 18L17 18C19.5 18 19.5 16 19.5 14L19.5 9'),
    path('M19.5 9L18 5'),
    path('M19.5 9L21 5'),
  ],
  butterfly: () => [
    path('M12 9C10 4.5 3 2.5 3 7.5C3 11 6 13 12 13C7 13 4.5 14.5 5 17.5C5.5 21 11 20 12 15Z'),
    path('M12 9C14 4.5 21 2.5 21 7.5C21 11 18 13 12 13C17 13 19.5 14.5 19 17.5C18.5 21 13 20 12 15Z'),
    path('M12 9C11.5 6.5 10.5 5 9.5 4M12 9C12.5 6.5 13.5 5 14.5 4'),
  ],
  ladybug: () => [
    path('M5 14C5 9.5 8 7.5 12 7.5S19 9.5 19 14S16 21 12 21S5 18.5 5 14Z'),
    path('M8.5 8.2C8.5 5.5 10 4 12 4S15.5 5.5 15.5 8.2'),
    path('M12 7.5L12 21'),
    dot(9, 12.5),
    dot(15, 12.5),
    dot(9, 16.5),
    dot(15, 16.5),
  ],
  dragonfly: (p) => [
    round(12, 5, 2.5, p),
    path('M10.9 7.2L10.9 19.8C10.9 21.5 13.1 21.5 13.1 19.8L13.1 7.2'),
    path('M10.9 9.8C8 7.5 2.5 6.5 2.5 9S8 12.3 10.9 11.3'),
    path('M13.1 9.8C16 7.5 21.5 6.5 21.5 9S16 12.3 13.1 11.3'),
    path('M10.9 13.5C8 13 3.5 14.5 4 17S9.5 17 10.9 15'),
    path('M13.1 13.5C16 13 20.5 14.5 20 17S14.5 17 13.1 15'),
    path('M10.9 17L13.1 17M10.9 19.2L13.1 19.2'),
  ],
  ant: (p) => [
    round(12, 6.5, 2.5, p),
    round(12, 11, 2, p),
    path('M12 13C14.5 13.5 15.5 15.5 15.5 17S14 21 12 21S8.5 18.5 8.5 17S9.5 13.5 12 13z'),
    path('M10.5 4.5L9 2.5H7M13.5 4.5L15 2.5H17'),
    path('M10 11L6.5 9.5L5 6.5M14 11L17.5 9.5L19 6.5'),
    path('M10.2 12L6 13.5L4 16.5M13.8 12L18 13.5L20 16.5'),
    path('M9.4 14.5L7 18L6.5 21M14.6 14.5L17 18L17.5 21'),
  ],
  spider: (p) => [
    round(12, 13, 4, p),
    round(12, 7, 2, p),
    path('M9.2 10.1L6.5 8.5L5.5 4M14.8 10.1L17.5 8.5L18.5 4'),
    path('M8.1 12L3.5 11L2.8 8M15.9 12L20.5 11L21.2 8'),
    path('M8.25 14.4L4 15.5L3.5 19M15.75 14.4L20 15.5L20.5 19'),
    path('M10 16.5L7.5 18.5L8 20.5M14 16.5L16.5 18.5L16 20.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  seahorse: P(3, ['bob'], lift(ALL, [11.9, 12.05], 1)),
  starfish: P(4, ['wiggle'], swing(ALL, [12, 11.83], 8)),
  snail: P(5, ['creep'], rattle(ALL, [12, 18], 0.8)),
  butterfly: P(3, ['flutter'], pop(ALL, [12, 11.79], 0.1)),
  ladybug: P(7, ['crawl'], rattle(ALL, [12, 12.5], 0.8)),
  dragonfly: P(7, ['hover'], lift(ALL, [12, 11.79], 1)),
  ant: P(7, ['scurry'], rattle(ALL, [12, 11.75], 0.8)),
  spider: P(6, ['creep'], rattle(ALL, [12, 12.25], 0.8)),
}
