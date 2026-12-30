// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'burner-fuel-can': 'tools',
  'insulated-carrier': 'tools',
  'sheet-pan-rack': 'tools',
  'cupcake-tower': 'tools',
  'champagne-tower': 'tools',
  'chocolate-fountain': 'tools',
  'carving-station': 'tools',
  'folding-table': 'tools',
  'folding-chair': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'burner-fuel-can': (p) => [
    path(
      'M12 2.5C12.5 5 16 6.3 16 9.5A4 3.5 0 0 1 8 9.5C8 8 8.6 7 9.7 6.2C9.7 7.4 10.3 8 11.1 8C11.6 6 11.1 4.5 12 2.5Z',
    ),
    rect(5.5, 13.5, 13, 7.5, R(2, p, 3.75)),
    path('M5.5 16.5L18.5 16.5'),
  ],
  'insulated-carrier': (p) => [
    rect(3, 8, 18, 13, R(3, p, 6.5)),
    path('M8 8V6c0-4 8-4 8 0v2'),
    path('M3 12L21 12'),
    path('M12 14.5L12 18.5M10.3 15.5L13.7 17.5M13.7 15.5L10.3 17.5'),
  ],
  'sheet-pan-rack': (p) => [
    path('M6 3L6 18.5'),
    path('M18 3L18 18.5'),
    path('M3.5 6L20.5 6'),
    path('M3.5 10.5L20.5 10.5'),
    path('M3.5 15L20.5 15'),
    round(6, 20, 1.5, p),
    round(18, 20, 1.5, p),
  ],
  'cupcake-tower': () => [
    path('M9.5 6C9.5 1.5 14.5 1.5 14.5 6ZM10 6L10.5 8.5L13.5 8.5L14 6'),
    path('M6 8.5L18 8.5'),
    path('M4.5 15.5C4.5 11 9.5 11 9.5 15.5ZM5 15.5L5.5 18.5L8.5 18.5L9 15.5'),
    path('M14.5 15.5C14.5 11 19.5 11 19.5 15.5ZM15 15.5L15.5 18.5L18.5 18.5L19 15.5'),
    path('M3 18.5L21 18.5'),
    path('M12 8.5L12 21'),
  ],
  'champagne-tower': () => [
    path('M8 3L16 3C16 6 14.2 7.5 12 7.5S8 6 8 3Z'),
    path('M12 7.5L12 11M9.5 11L14.5 11'),
    path('M3 13L11 13C11 16 9.2 17.5 7 17.5S3 16 3 13Z'),
    path('M7 17.5L7 21M4.5 21L9.5 21'),
    path('M13 13L21 13C21 16 19.2 17.5 17 17.5S13 16 13 13Z'),
    path('M17 17.5L17 21M14.5 21L19.5 21'),
  ],
  'chocolate-fountain': () => [
    path('M9.5 8.5C9.5 1.5 14.5 1.5 14.5 8.5'),
    path('M7 13.5C7 6 17 6 17 13.5C15.8 15 15 12.7 13.7 13.7S11.5 14.5 10.3 13.7S8.2 15 7 13.5Z'),
    path('M3.5 19C3.5 10.5 20.5 10.5 20.5 19C19 20.2 18 18 16.3 19S13.5 20 12 19S9.4 20 7.7 19S5 20.2 3.5 19Z'),
    path('M5 21.5L19 21.5'),
  ],
  'carving-station': (p) => [
    path('M8 7.5C8 3 16 3 16 7.5Z'),
    pline(
      [
        [3.5, 17.5],
        [3.5, 2.5],
        [12, 2.5],
        [12, 4.13],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6.5 17.5C6 8.5 17.5 9.5 17.5 14C17.5 16 16.5 17.5 15.5 17.5'),
    path('M17.24 12.88L20.05 10.39'),
    round(20.5, 9.5, 1, p),
    rect(2.5, 17.5, 19, 3.5, R(1.5, p, 1.75)),
  ],
  'folding-table': (p) => [
    rect(2.5, 5, 19, 3, R(1, p, 1.5)),
    path('M6 8L17 19.5'),
    path('M18 8L7 19.5'),
    path('M4 19.5L9 19.5'),
    path('M15 19.5L20 19.5'),
  ],
  'folding-chair': (p) => [
    rect(7, 2.5, 10, 6, R(2, p, 3)),
    path('M9 8.5L9 13M15 8.5L15 13'),
    rect(5, 13, 14, 2.5, R(1, p, 1.25)),
    path('M7 15.5L16.5 21.5'),
    path('M17 15.5L7.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'burner-fuel-can': P(3, ['flame'], swing(0, [12, 11], 6)),
  'insulated-carrier': P(4, ['bounce'], lift(ALL, [12, 21], 1)),
  'sheet-pan-rack': P(7, ['roll'], rattle(ALL, [12, 21.5], 0.8)),
  'cupcake-tower': P(6, ['pop'], pop(0, [12, 8.5], 0.12)),
  'champagne-tower': P(6, ['clink'], swing([0, 1], [12, 11], 6)),
  'chocolate-fountain': P(4, ['flow'], ...stagger([0, 1, 2], { x: 0, y: 0.8 })),
  'carving-station': P(6, ['carve'], rattle([2, 3, 4], [13.99, 13], 1)),
  'folding-table': P(5, ['fold'], press(ALL, [12, 19.5], 1)),
  'folding-chair': P(5, ['fold'], press([0, 1], [12, 13], 1)),
}
