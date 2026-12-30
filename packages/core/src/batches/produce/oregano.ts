// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  oregano: 'produce',
  'sage-leaf': 'produce',
  tarragon: 'produce',
  'bay-leaf': 'produce',
  'lavender-sprig': 'produce',
  sorrel: 'produce',
  nettle: 'produce',
  'dandelion-leaf': 'produce',
  'garlic-braid': 'produce',
  'chili-string': 'produce',
}

export const recipes: Record<string, Recipe> = {
  oregano: (p) => [
    path('M12 21.5L12 6.5'),
    round(12, 4.5, 2, p),
    round(8, 7, 2, p),
    round(16, 7, 2, p),
    path('M12 14C9 15.5 5 14 4.5 11C7.5 9.5 11.5 11 12 14Z'),
    path('M12 14C15 15.5 19 14 19.5 11C16.5 9.5 12.5 11 12 14Z'),
    path('M12 20C9.5 21 7 20 6 17.5C9 16.5 11.5 17.5 12 20Z'),
    path('M12 20C14.5 21 17 20 18 17.5C15 16.5 12.5 17.5 12 20Z'),
  ],
  'sage-leaf': () => [
    path('M19 3.5C22 8 19.5 15 14.5 17.5C12 18.8 9 18.5 7.5 17C6 15.5 5.7 12.5 7 10C9.5 5 14.5 2.5 19 3.5Z'),
    path('M3.5 21C7.5 17 12 12 16 7'),
    path('M11 13L10 9'),
    path('M11 13L15 14'),
  ],
  tarragon: () => [
    path('M12 21.5L12 8'),
    path('M12 8C10 6 10.5 4 12 2.5C13.5 4 14 6 12 8Z'),
    path('M12 13C8.5 12.5 6 10.5 5 7C8.5 7.5 11 9.5 12 13Z'),
    path('M12 13C15.5 12.5 18 10.5 19 7C15.5 7.5 13 9.5 12 13Z'),
    path('M12 19C8.5 18.5 6 16.5 5 13C8.5 13.5 11 15.5 12 19Z'),
    path('M12 19C15.5 18.5 18 16.5 19 13C15.5 13.5 13 15.5 12 19Z'),
  ],
  'bay-leaf': () => [path('M20.5 3.5C20.5 11 17 18.5 6 18C5.5 8 13 3.5 20.5 3.5Z'), path('M3 21L16 8')],
  'lavender-sprig': () => [
    path('M13.5 21.5L13.5 10'),
    path('M13.5 2.5C15 3.5 15 5.5 13.5 6.5C12 5.5 12 3.5 13.5 2.5Z'),
    path('M13.5 10C11.5 10 10 9 10 7C12 7 13.5 8 13.5 10Z'),
    path('M13.5 10C15.5 10 17 9 17 7C15 7 13.5 8 13.5 10Z'),
    path('M13.5 14C11.5 14 10 13 10 11C12 11 13.5 12 13.5 14Z'),
    path('M13.5 14C15.5 14 17 13 17 11C15 11 13.5 12 13.5 14Z'),
    path('M13.5 20C10.5 20 8 18 7.5 15C10.5 15 13 17 13.5 20Z'),
  ],
  sorrel: () => [
    path(
      'M12 2.5C16 6 17.5 10 17 14C16.8 16 18 18 19 19.5C16 19.5 13.5 17.5 12 15.5C10.5 17.5 8 19.5 5 19.5C6 18 7.2 16 7 14C6.5 10 8 6 12 2.5Z',
    ),
    path('M12 21.5L12 7'),
  ],
  nettle: () => [
    path(
      'M12 2.5L14 6L17 7L16 8.5L19 10.5L17.5 12L19.5 15L16.5 15L17 18L12 17.5L7 18L7.5 15L4.5 15L6.5 12L5 10.5L8 8.5L7 7L10 6Z',
    ),
    path('M12 21.5L12 7'),
    path('M12 14L9 11.5'),
    path('M12 14L15 11.5'),
  ],
  'dandelion-leaf': () => [
    path(
      'M19.5 3C21 7 20 10 17 10.5L19 12.5C17.5 14.5 15.5 15 13.5 14L14.5 16.5C12.5 18 10 18 8 17C9 14 9 14 6.5 13.5C8 11.5 9 11 11 11.5C10 9 10.5 7.5 12.5 6.5C13.5 9 14 9 15 9C14.5 6 16 3.5 19.5 3Z',
    ),
    path('M3 21L17 6.5'),
  ],
  'garlic-braid': () => [
    path('M10 2.5C10 4.5 14 4.5 14 6.5C14 8.5 12 8.5 12 10'),
    path('M14 2.5C14 4.5 10 4.5 10 6.5C10 8.5 12 8.5 12 10'),
    path('M7 9C7.5 11 11 11 11 13.5C11 16 9 16.5 7 16.5C5 16.5 3 16 3 13.5C3 11 6.5 11 7 9Z'),
    path('M17 9C17.5 11 21 11 21 13.5C21 16 19 16.5 17 16.5C15 16.5 13 16 13 13.5C13 11 16.5 11 17 9Z'),
    path('M12 13.5C12.5 15.5 16 15.5 16 18C16 20.5 14 21 12 21C10 21 8 20.5 8 18C8 15.5 11.5 15.5 12 13.5Z'),
    path('M12 10L12 13.5'),
  ],
  'chili-string': () => [
    path('M12 2.5L12 20'),
    path('M7.5 7C10 7.5 10 11 9 13.5C8 16 6 17.5 3 17.5C5 15.5 5 13.5 5 11C5 8.5 6 7 7.5 7Z'),
    path('M16.5 10.5C14 11 14 14.5 15 17C16 19.5 18 21 21 21C19 19 19 17 19 14.5C19 12 18 10.5 16.5 10.5Z'),
    path('M12 4C10 4 8 5 7.5 7'),
    path('M12 7.5C14 7.5 16 8.5 16.5 10.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  oregano: P(8, ['swing'], swing(ALL, [12, 21.5], 5)),
  'sage-leaf': P(4, ['swing'], swing(ALL, [3.5, 21], 5)),
  tarragon: P(6, ['swing'], swing(ALL, [12, 21.5], 5)),
  'bay-leaf': P(2, ['swing'], swing(ALL, [3, 21], 6)),
  'lavender-sprig': P(7, ['swing'], swing(ALL, [13.5, 21.5], 5)),
  sorrel: P(2, ['swing'], swing(ALL, [12, 21.5], 5)),
  nettle: P(4, ['rattle'], rattle(ALL, [12, 12], 0.8)),
  'dandelion-leaf': P(2, ['swing'], swing(ALL, [3, 21], 5)),
  'garlic-braid': P(6, ['swing'], swing(ALL, [12, 2.5], 5)),
  'chili-string': P(5, ['swing'], swing(ALL, [12, 2.5], 6)),
}
