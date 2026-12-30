// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, pulse, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'roman-blind': 'home',
  'roller-blind': 'home',
  shutter: 'home',
  'paint-swatch': 'home',
  'floor-plan': 'home',
  'mood-board': 'home',
  'tile-sample': 'home',
  'stained-glass': 'home',
  'chimney-mantel': 'home',
  'ceiling-medallion': 'home',
}

export const recipes: Record<string, Recipe> = {
  'roman-blind': (p) => [
    rect(3, 3, 17, 3.5, R(1, p, 1.75)),
    path('M5 6.5L5 17C6.5 19 14.5 19 16 17L16 6.5'),
    path('M5 11.5C6.5 13.5 14.5 13.5 16 11.5'),
    path('M5 14.5C6.5 16.5 14.5 16.5 16 14.5'),
    path('M19.5 6.39L19.5 17'),
    round(19.5, 18.5, 1.5, p),
  ],
  'roller-blind': (p) => [
    rect(3, 3, 18, 4.5, R(2, p, 2.25)),
    path('M5 7.5L5 16L19 16L19 7.5'),
    path('M12 16L12 18.5'),
    round(12, 20, 1.5, p),
  ],
  shutter: (p) => [
    rect(3, 3, 8, 18, R(1.5, p, 4)),
    rect(13, 3, 8, 18, R(1.5, p, 4)),
    path('M3 7.5L11 9M3 12L11 13.5M3 16.5L11 18'),
    path('M21 7.5L13 9M21 12L13 13.5M21 16.5L13 18'),
  ],
  'paint-swatch': (p) => [
    rect(3.5, 2.5, 6.5, 19, R(2, p, 3.25)),
    path('M3.5 7.5L10 7.5'),
    path('M3.5 12.5L10 12.5'),
    path('M10 15L15 5.5C15.5 4.5 16.5 4 17.5 4.5L19.5 5.5C20.5 6 21 7 20.5 8L14 20'),
    path('M10 20L19 20C20 20 21 19 21 18L21 15C21 14 20 13 19 13L17.84 13'),
    dot(6.5, 17.5),
  ],
  'floor-plan': (p) => [
    rect(3, 3, 18, 18, R(1, p, 9)),
    path('M12 3L12 9'),
    path('M3 13L8 13'),
    path('M12 21v-8h9'),
    path('M12 13C9 13 7 11.2 7 8'),
  ],
  'mood-board': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    rect(5.5, 7, 7, 10, R(1, p, 3.5)),
    path('M5.5 15L8 12L10 14L12.5 11.5'),
    round(17, 9, 2, p),
    rect(15, 14, 4, 3.5, R(1, p, 1.75)),
  ],
  'tile-sample': (p) => [
    rect(3, 3, 14, 14, R(1.5, p, 7)),
    path('M3 10c4 0 7-3 7-7c0 4 3 7 7 7c-4 0-7 3-7 7c0-4-3-7-7-7z'),
    path('M17 7L19.5 7C20.3 7 21 7.7 21 8.5L21 19.5C21 20.3 20.3 21 19.5 21L8.5 21C7.7 21 7 20.3 7 19.5L7 17'),
  ],
  'stained-glass': (p) => [
    path('M4.5 21L4.5 10.5C4.5 0.5 19.5 0.5 19.5 10.5L19.5 21Z'),
    path('M12 3L12 21'),
    path('M4.5 11L19.5 11'),
    path('M4.5 11L12 16L19.5 11'),
    round(12, 11, 3.5, p),
  ],
  'chimney-mantel': (p) => [
    path('M2.5 10.5L21.5 10.5'),
    pline(
      [
        [4.5, 10.5],
        [4.5, 21],
        [19.5, 21],
        [19.5, 10.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M8 21L8 17C8 12.5 16 12.5 16 17L16 21'),
    pline(
      [
        [6.5, 10.5],
        [7.5, 3],
        [16.5, 3],
        [17.5, 10.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 16C13.5 17.5 13.8 19 12 19.5C10.2 19 10.5 17.5 12 16Z'),
  ],
  'ceiling-medallion': (p) => [
    round(12, 12, 9.5, p),
    round(12, 12, 3, p),
    path(
      'M12 9C10.5 7 10.5 5 12 2.5C13.5 5 13.5 7 12 9ZM12 15C10.5 17 10.5 19 12 21.5C13.5 19 13.5 17 12 15ZM9 12C7 10.5 5 10.5 2.5 12C5 13.5 7 13.5 9 12ZM15 12C17 10.5 19 10.5 21.5 12C19 13.5 17 13.5 15 12Z',
    ),
    path('M9.9 9.9L5.28 5.28M14.1 9.9L18.72 5.28M9.9 14.1L5.28 18.72M14.1 14.1L18.72 18.72'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'roman-blind': P(6, ['pull'], lift([4, 5], [19.5, 6.39], 1)),
  'roller-blind': P(4, ['pull'], lift([2, 3], [12, 16], -1)),
  shutter: P(
    4,
    ['swing'],
    on([0, 2], [3, 12], pulse(1, { t: 0, w: 0.8, h: -0.15 }), wave(1, { n: 2, h: 0.03 })),
    on([1, 3], [21, 12], pulse(1, { t: 0.1, w: 0.8, h: -0.15 }), wave(1, { n: 2, h: 0.03 })),
  ),
  'paint-swatch': P(6, ['fan'], swing([3, 4], [6.7, 17.5], 7)),
  'floor-plan': P(5, ['draw'], ...stagger([0, 1, 2], { x: 0, y: 1 })),
  'mood-board': P(5, ['pin'], pop([1, 2], [9, 12], 0.1), pop([3, 4], [17, 12.25], 0.15)),
  'tile-sample': P(3, ['lift'], lift(ALL, [12, 21], 1)),
  'stained-glass': P(5, ['glint'], pop(4, [12, 11], 0.12)),
  'chimney-mantel': P(5, ['flicker'], flicker(4, [12, 19.5])),
  'ceiling-medallion': P(4, ['spin'], swing(ALL, [12, 12], 45)),
}
