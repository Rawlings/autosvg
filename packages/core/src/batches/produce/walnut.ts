// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  walnut: 'produce',
  hazelnut: 'produce',
  'chickpea-pod': 'produce',
  'dill-sprig': 'produce',
  'mint-sprig': 'produce',
  'za-atar-jar': 'produce',
}

export const recipes: Record<string, Recipe> = {
  walnut: () => [
    path(
      'M12 3C14 2.5 16 3.5 17 5C19.5 6 20.5 8.5 20 11C20.5 13.5 20 16 18 17.5C17 20 14.5 21 12 21S7 20 6 17.5C4 16 3.5 13.5 4 11C3.5 8.5 4.5 6 7 5C8 3.5 10 2.5 12 3Z',
    ),
    path('M12 3C10.5 5 13.5 7 12 9S13.5 13 12 15S13 19 12 21'),
    path('M9 7.5C7 7.5 7.5 10.5 9 11C7 11.5 6.5 14.5 9 15.5'),
    path('M15 7.5C17 7.5 16.5 10.5 15 11C17 11.5 17.5 14.5 15 15.5'),
  ],
  hazelnut: () => [
    path('M12 3C13 4.5 19.5 6 19.5 12.5L4.5 12.5C4.5 6 11 4.5 12 3Z'),
    path('M4.5 12.5C4.5 18 8 21 12 21S19.5 18 19.5 12.5'),
    path('M4.5 12.5L7 16.5L9.5 13.5L12 17.5L14.5 13.5L17 16.5L19.5 12.5'),
  ],
  'chickpea-pod': (p) => [
    path('M4.5 19.5C1.5 15.5 4 9.5 8.5 7.5S18.5 4 20 6S18.5 13.5 14.5 17S7 21.5 4.5 19.5Z'),
    round(8.5, 15, 2.5, p),
    round(14.5, 10.5, 2.5, p),
    path('M20 6C20.5 4.5 20 3.5 19 3'),
  ],
  'dill-sprig': () => [
    path('M12 21.5L12 6'),
    path('M12 17L6 11.5M12 17L18 11.5'),
    path('M12 11L7 6.5M12 11L17 6.5'),
    path('M6 11.5L3 11M6 11.5L5.5 8.5M18 11.5L21 11M18 11.5L18.5 8.5'),
    path('M12 6L9.5 3M12 6L14.5 3M7 6.5L4.5 5.5M7 6.5L6.5 3.5M17 6.5L19.5 5.5M17 6.5L17.5 3.5'),
  ],
  'mint-sprig': () => [
    path('M12 21.5L12 9'),
    path('M12 9.5C8.5 8 8 4.5 12 2.5C16 4.5 15.5 8 12 9.5ZM12 5.5L12 9.5Z'),
    path('M12 15.5C9 17.5 3.5 17 2.5 11C7.5 9.5 11 11 12 15.5ZM7 12.5L12 15.5Z'),
    path('M12 18C15 20 20.5 19.5 21.5 13.5C16.5 12 13 13.5 12 18ZM17 15L12 18Z'),
  ],
  'za-atar-jar': (p) => [
    rect(5.5, 6.5, 13, 15, R(3, p, 6.5)),
    rect(7, 2.5, 10, 4, R(1.5, p, 2)),
    path('M9 17.5C9 14 11.5 11.5 15 11C15 15 13 17.5 9 17.5Z'),
    path('M9 17.5L8.5 18.5'),
    dot(15, 17),
  ],
}

export const poses: Record<string, PoseSpec> = {
  walnut: P(4, ['rattle'], rattle(ALL, [12, 11.93], 0.8)),
  hazelnut: P(3, ['swing'], swing(ALL, [12, 21], 10)),
  'chickpea-pod': P(4, ['swing'], swing(ALL, [20.39, 3], 7)),
  'dill-sprig': P(5, ['swing'], swing(ALL, [12, 21.5], 6)),
  'mint-sprig': P(4, ['swing'], swing(ALL, [12, 21.5], 7)),
  'za-atar-jar': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
}
