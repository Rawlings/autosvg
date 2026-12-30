// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'remote-control-car': 'play',
  'model-train-track': 'play',
  'building-brick': 'play',
  'magnetic-tiles': 'play',
  'marble-run': 'play',
  'toy-robot-dog': 'play',
  'slime-jar': 'play',
  'cap-gun': 'play',
  'pinball-machine': 'play',
  'claw-machine': 'play',
}

export const recipes: Record<string, Recipe> = {
  'remote-control-car': (p) => [
    path('M3 16.5L3 14C3 13 3.5 12.5 4.5 12.5L6 12.5L8 9L15 9L17.5 12.5L19 12.5C20 12.5 21 13.5 21 14.5L21 16.5'),
    round(7, 17.5, 2.5, p),
    round(17, 17.5, 2.5, p),
    path('M9.5 17.5L14.5 17.5'),
    path('M9 9L5 3.5'),
    path('M10.5 5.5C11 4 12 3.2 13.5 3'),
  ],
  'model-train-track': (p) => [
    rect(2.5, 5, 19, 14, R(7, p, 7)),
    rect(6.5, 9, 11, 6, R(3, p, 3)),
    path('M9.5 5L9.5 9'),
    path('M14.5 5L14.5 9'),
    path('M9.5 15L9.5 19'),
    path('M14.5 15L14.5 19'),
  ],
  'building-brick': (p) => [
    rect(3.5, 9, 17, 11, R(1.5, p, 5.5)),
    rect(6, 5, 4.5, 4, R(1, p, 2)),
    rect(13.5, 5, 4.5, 4, R(1, p, 2)),
  ],
  'magnetic-tiles': (p) => [
    rect(3, 12, 9, 9, R(1.5, p, 4.5)),
    rect(5.5, 14.5, 4, 4, R(0.5, p, 2)),
    poly(
      [
        [7.5, 9],
        [12, 2.5],
        [16.5, 9],
      ],
      [1, 1, 1],
      p,
    ),
    poly(
      [
        [14.5, 12],
        [21, 21],
        [14.5, 21],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'marble-run': (p) => [
    round(6, 4.5, 2, p),
    path('M2.5 9L17 12'),
    path('M21.5 13.5L7 16.5'),
    path('M2.5 18.5L17 21.5'),
  ],
  'toy-robot-dog': (p) => [
    rect(3, 6, 8, 7, R(2, p, 3.5)),
    dot(6, 9.5),
    rect(9, 13, 11, 4.5, R(1.5, p, 2.25)),
    path('M10.5 17.5L10.5 21'),
    path('M18.5 17.5L18.5 21'),
    path('M19 13L21 9'),
    path('M6.5 6L6.5 3'),
  ],
  'slime-jar': (p) => [
    rect(7, 3, 10, 3.5, R(1, p, 1.75)),
    path(
      'M7.55 6.39C6 7.5 5 8.5 5 10.5L5 19C5 20.1 5.9 21 7 21L17 21C18.1 21 19 20.1 19 19L19 10.5C19 8.5 18 7.5 16.45 6.39',
    ),
    path('M5 12C6.5 11 8 11 9.5 12L9.5 15C9.5 16.5 12 16.5 12 15L12 12C14.5 13.5 16.5 13 19 12'),
  ],
  'cap-gun': () => [
    path('M2.5 6L17.5 6L17.5 10L11 10L10 12.5L9.5 12.5L10.5 16L9.5 20L5 20L6.5 12.5L4.5 10L2.5 10Z'),
    path('M10.07 12.33C10.5 14.5 11 15.5 13.5 15L14 10'),
    path('M4 6L4 4'),
    path('M20 5.5L21.5 4'),
    path('M20 9.5L21.5 10.5'),
  ],
  'pinball-machine': (p) => [
    path('M5 21.5L5 9A7 6.5 0 0 1 19 9L19 21.5Z'),
    round(10, 8.5, 2, p),
    round(14.5, 12.5, 1.5, p),
    path('M7.5 16L10.5 18.5'),
    path('M16.5 16L13.5 18.5'),
  ],
  'claw-machine': (p) => [
    rect(4, 2.5, 16, 19, R(2, p, 8)),
    path('M4 15L20 15'),
    path('M12 2.5L12 6.62'),
    pline(
      [
        [10, 11.5],
        [8.5, 9],
        [12, 6.5],
        [15.5, 9],
        [14, 11.5],
      ],
      [0, 0.5, 0.5, 0.5, 0],
      p,
    ),
    dot(8, 18),
    path('M13 18L17 18'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'remote-control-car': P(6, ['rattle'], rattle(ALL, [12, 20], 0.8)),
  'model-train-track': P(6, ['pop'], pop(ALL, [12, 12], 0.08)),
  'building-brick': P(3, ['press'], press(ALL, [12, 20], 1)),
  'magnetic-tiles': P(4, ['pop'], pop(2, [12, 9], 0.12)),
  'marble-run': P(4, ['rattle'], rattle(0, [6, 4.5], 1)),
  'toy-robot-dog': P(7, ['lift'], lift(ALL, [12, 21], 1)),
  'slime-jar': P(3, ['boil'], swing(ALL, [12, 21], 4)),
  'cap-gun': P(5, ['press'], press(ALL, [21.5, 12], 1)),
  'pinball-machine': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'claw-machine': P(6, ['swing'], swing([2, 3], [12, 2.5], 8)),
}
