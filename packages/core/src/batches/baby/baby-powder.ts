// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'baby-powder': 'baby',
  'baby-lotion': 'baby',
  'baby-bathtub': 'baby',
  'baby-towel': 'baby',
  'potty-chair': 'baby',
  bassinet: 'baby',
  cradle: 'baby',
  'moses-basket': 'baby',
  playpen: 'baby',
  'baby-gate': 'baby',
}

export const recipes: Record<string, Recipe> = {
  'baby-powder': () => [
    path(
      'M8.5 9C8.5 12 9.8 12.8 9.8 14C9.8 15.5 7.5 16.5 7.5 19C7.5 20.5 8.5 21.5 10 21.5L14 21.5C15.5 21.5 16.5 20.5 16.5 19C16.5 16.5 14.2 15.5 14.2 14C14.2 12.8 15.5 12 15.5 9z',
    ),
    path('M9 9C9 6.5 10 5.5 12 5.5s3 1 3 3.5'),
    dot(12, 3),
    dot(17, 5),
    dot(7, 5),
  ],
  'baby-lotion': (p) => [
    rect(6.5, 10, 11, 11, R(3, p, 5.5)),
    path('M10 10V7h4v3'),
    path('M12 7V3.5H8.5'),
    path('M12 12.8c1.3 1.6 2.2 2.6 2.2 3.8a2.2 2.2 0 0 1-4.4 0c0-1.2.9-2.2 2.2-3.8z'),
  ],
  'baby-bathtub': (p) => [
    path('M3 11h18c0 4.5-2.5 7.5-6 7.5H9C5.5 18.5 3 15.5 3 11z'),
    path('M7.55 18.32L6.5 21'),
    path('M16.45 18.32L17.5 21'),
    round(9, 6.5, 2, p),
    round(14.5, 4.5, 1.5, p),
  ],
  'baby-towel': () => [
    path('M3 4L21 4'),
    path('M6 4v14.5c0 1.5 1 2 2 2h8c1 0 2-.5 2-2V4'),
    path('M6 17L18 17'),
    path('M12 13.5C10 12.3 8.5 10.9 8.5 9.4A1.8 1.8 0 0 1 12 8.8A1.8 1.8 0 0 1 15.5 9.4C15.5 10.9 14 12.3 12 13.5Z'),
  ],
  'potty-chair': () => [
    path('M7 11.87L7 8A5 5 0 0 1 17 8L17 11.87'),
    path('M4 13.5C4 10.8 20 10.8 20 13.5S4 16.2 4 13.5Z'),
    path('M4 13.5l2.5 7h11l2.5-7'),
  ],
  bassinet: () => [
    path('M4 9.5h16c0 4-2.5 6.5-6 6.5h-4c-3.5 0-6-2.5-6-6.5z'),
    path('M4 9.5C4 5.5 7 3 11 3v6.5'),
    path('M8.08 15.72L16 21'),
    path('M15.92 15.72L8 21'),
  ],
  cradle: () => [
    path('M4.5 4L4.5 18.5'),
    path('M19.5 7.5L19.5 18.5'),
    path('M4.5 10.5L19.5 10.5'),
    path('M4.5 15.5L19.5 15.5'),
    path('M9.5 10.5L9.5 15.5'),
    path('M14.5 10.5L14.5 15.5'),
    path('M2.5 17C7.5 21.5 16.5 21.5 21.5 17'),
  ],
  'moses-basket': () => [
    path('M3 12.5h18c-.5 4.5-3 7.5-7 7.5h-4c-4 0-6.5-3-7-7.5z'),
    path('M3 12.5C3 7 6 4.5 10 4.5v8'),
    path('M12.5 12.5c0-6 6-6 6 0'),
    path('M3.98 16L20.02 16'),
  ],
  playpen: (p) => [
    round(12, 7.5, 3.5, p),
    path('M3 11L21 11'),
    path('M3 8.5L3 21'),
    path('M21 8.5L21 21'),
    path('M3 18.5L21 18.5'),
    path('M8.5 11L8.5 18.5'),
    path('M15.5 11L15.5 18.5'),
  ],
  'baby-gate': (p) => [
    path('M3 4L3 21'),
    path('M21 4L21 21'),
    rect(6, 7, 12, 11, R(1, p, 5.5)),
    path('M10 7L10 18'),
    path('M14 7L14 18'),
    path('M3 9L6 9'),
    path('M18 9L21 9'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'baby-powder': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.9)),
  'baby-lotion': P(4, ['press'], press(2, [10.25, 7], 1)),
  'baby-bathtub': P(5, ['pop'], lift([3, 4], [11.5, 5.75], 1)),
  'baby-towel': P(4, ['swing'], swing([1, 2, 3], [12, 4], 6)),
  'potty-chair': P(3, ['press'], press(ALL, [12, 20.5], 1)),
  bassinet: P(4, ['swing'], swing(ALL, [12, 21], 5)),
  cradle: P(7, ['swing'], swing(ALL, [12, 20.5], 8)),
  'moses-basket': P(4, ['swing'], swing(ALL, [12, 4.5], 5)),
  playpen: P(7, ['lift'], lift(0, [12, 7.5], 1)),
  'baby-gate': P(7, ['swing'], swing([2, 3, 4, 6], [6, 12.5], 8)),
}
