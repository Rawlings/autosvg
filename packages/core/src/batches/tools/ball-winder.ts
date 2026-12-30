// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ball-winder': 'tools',
  'row-counter': 'tools',
  'weaving-loom': 'tools',
  'loom-shuttle': 'tools',
  'quilt-block': 'tools',
  quilt: 'tools',
  'button-jar': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'ball-winder': (p) => [
    rect(5.5, 3, 13, 9.5, R(4, p, 4.75)),
    path('M9 3L15 12.5M13 3L18.3 9.77'),
    path('M12 12.5L12 17'),
    rect(4, 17, 12, 4, R(1.5, p, 2)),
    pline(
      [
        [16, 19],
        [20.5, 19],
        [20.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'row-counter': (p) => [
    round(12, 13.5, 8, p),
    rect(6.5, 10, 11, 7, R(1.5, p, 3.5)),
    path('M9 12.5L10 12L10 15M13.5 12.5C14 11.5 15.5 11.7 15.5 12.8C15.5 13.5 14.5 14.1 13.5 15L15.5 15'),
    rect(10, 2.5, 4, 3, R(1, p, 1.5)),
  ],
  'weaving-loom': () => [
    path('M3 3.5L21 3.5'),
    path('M3 20.5L21 20.5'),
    path('M6.5 3.5L6.5 20.5'),
    path('M12 3.5L12 20.5'),
    path('M17.5 3.5L17.5 20.5'),
    path('M3 12C4.2 10.2 5.3 10.2 6.5 12S10.8 13.8 12 12S16.3 10.2 17.5 12S19.8 13.8 21 12'),
    path('M3 16.5C4.2 18.3 5.3 18.3 6.5 16.5S10.8 14.7 12 16.5S16.3 18.3 17.5 16.5S19.8 14.7 21 16.5'),
  ],
  'loom-shuttle': (p) => [
    path('M2.5 9C6 5 9 4.5 12 4.5S18 5 21.5 9C18 13 15 13.5 12 13.5S6 13 2.5 9Z'),
    rect(7, 7, 10, 4, R(2, p, 2)),
    path('M12 11C12 17 17 14 18.5 19.5'),
    path('M10.5 7L10.5 11'),
    path('M13.5 7L13.5 11'),
  ],
  'quilt-block': (p) => [rect(3, 3, 18, 18, R(2, p, 9)), path('M12 3L21 12L12 21L3 12Z'), rect(7.5, 7.5, 9, 9, 0)],
  quilt: (p) => [
    poly(
      [
        [4, 3],
        [20, 3],
        [20, 15],
        [14, 21],
        [4, 21],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14 20.89L14 15L19.89 15'),
    path('M4 9L10 3M4 15L16 3M7 18L20 5M4 9L14 18.5M10 3L20 13'),
  ],
  'button-jar': (p) => [
    rect(7, 2.5, 10, 3.5, R(1, p, 1.75)),
    path('M8 6C8 7.5 5 8 5 10.5L5 19A2 2 0 0 0 7 21L17 21A2 2 0 0 0 19 19L19 10.5C19 8 16 7.5 16 6'),
    round(10, 16.5, 2.5, p),
    round(14, 11.5, 2.5, p),
    dot(10, 16.5),
    dot(14, 11.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ball-winder': P(5, ['wind'], swing([0, 1], [12, 7.75], 8)),
  'row-counter': P(4, ['click'], press(3, [12, 5.5], 1)),
  'weaving-loom': P(7, ['weave'], lift([5, 6], [12, 14.25], 1)),
  'loom-shuttle': P(5, ['shuttle'], rattle(ALL, [12, 12], 1.2)),
  'quilt-block': P(3, ['piece'], swing(2, [12, 12], 45)),
  quilt: P(3, ['fold'], pop(1, [19.89, 20.89], 0.12)),
  'button-jar': P(6, ['rattle'], rattle([2, 3, 4, 5], [12, 14], 0.8)),
}
