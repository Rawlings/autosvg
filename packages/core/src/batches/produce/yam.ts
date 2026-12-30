// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  yam: 'produce',
  cassava: 'produce',
  turnip: 'produce',
  parsnip: 'produce',
  shallot: 'produce',
  scallion: 'produce',
}

export const recipes: Record<string, Recipe> = {
  yam: () => [
    path(
      'M4 20C3 17.5 5 14.5 7.5 11.5C10.5 7.5 14 4 17.5 4C20.5 4 21 6.5 19.5 9C18 11.5 17 12 15.5 15C13.5 19 10.5 20.5 8 20C6.5 19.7 5 21 4 20Z',
    ),
    path('M9 13L11 14.5'),
    path('M14 8L16 9.5'),
    path('M10 17L12 17.5'),
  ],
  cassava: () => [
    path('M13.5 5.5C15 3.5 17 4.5 18.3 5.7C19.5 7 20.5 9 18.5 10.5C16.5 12 12.3 7.5 13.5 5.5Z'),
    path('M13.5 5.5C8.5 8 4.5 13 3.5 20.5C11 19.5 16 15.5 18.5 10.5'),
    dot(16, 8),
    path('M7.5 13.5L9.5 14.5'),
    path('M12 15L13.77 16.33'),
  ],
  turnip: () => [
    path('M12 9.5C16.5 9.5 19 11.3 19 13.8C19 17 13.5 17.5 12 21.5C10.5 17.5 5 17 5 13.8C5 11.3 7.5 9.5 12 9.5Z'),
    path('M12 9.5C12 6 10 3 6.5 3C6.5 6.5 8.5 9.5 12 9.5Z'),
    path('M12 9.5C12 6 14 3 17.5 3C17.5 6.5 15.5 9.5 12 9.5Z'),
    path('M5.1 13C8 14.8 16 14.8 18.9 13'),
  ],
  parsnip: () => [
    path('M7 8.5C7 7 9 6.5 12 6.5C15 6.5 17 7 17 8.5C17 11.5 13 14 12 21C11 14 7 11.5 7 8.5Z'),
    path('M12 6.5L12 3'),
    path('M10 6.5L8 3.5'),
    path('M14 6.5L16 3.5'),
    path('M7.83 11L11 11'),
    path('M15.6 12L13 12'),
  ],
  shallot: () => [
    path('M9.5 3C9.5 7.5 4.5 9.5 4.5 14.5C4.5 18 7 19.5 9.5 19.5C12 19.5 14.5 18 14.5 14.5C14.5 9.5 9.5 7.5 9.5 3Z'),
    path('M15 4.5C15 8 19.5 10.5 19.5 14.5C19.5 17.5 17.5 19 12.66 18.53'),
    path('M8.04 19.32L7 21.5'),
    path('M10.96 19.32L12 21.5'),
  ],
  scallion: () => [
    path('M10.5 13L10.5 16C8.5 17 8.5 19.5 12 19.5C15.5 19.5 15.5 17 13.5 16L13.5 13'),
    path('M10.5 13C10 9 8 5 4.5 3'),
    path('M13.5 13C14 9 16 6 19.5 5'),
    path('M12 13C12 9 12 6 13.5 2.5'),
    path('M10.5 19.3L9.5 21.3'),
    path('M13.5 19.3L14.5 21.3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  yam: P(4, ['rattle'], rattle(ALL, [12.03, 12.19], 0.8)),
  cassava: P(5, ['rattle'], swing(ALL, [11.57, 12.43], 6)),
  turnip: P(4, ['swing'], swing([1, 2], [12, 9.5], 8)),
  parsnip: P(6, ['lift'], lift(ALL, [12, 21], 1)),
  shallot: P(4, ['swing'], swing(ALL, [12, 21.5], 5)),
  scallion: P(6, ['swing'], swing([1, 2, 3], [12, 13], 5)),
}
