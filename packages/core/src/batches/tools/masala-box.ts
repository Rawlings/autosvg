// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'masala-box': 'tools',
  'tawa-griddle': 'tools',
  'belan-board': 'tools',
  kadai: 'tools',
  'tiffin-carrier': 'tools',
  'spice-scoop': 'tools',
  'idli-stand': 'tools',
}

export const recipes: Record<string, Recipe> = {
  'masala-box': (p) => [
    round(12, 12, 9.5, p),
    path(
      'M10.2 12C10.2 11.01 11.01 10.2 12 10.2C12.99 10.2 13.8 11.01 13.8 12C13.8 12.99 12.99 13.8 12 13.8C11.01 13.8 10.2 12.99 10.2 12zM15.7 12C15.7 11.01 16.51 10.2 17.5 10.2C18.49 10.2 19.3 11.01 19.3 12C19.3 12.99 18.49 13.8 17.5 13.8C16.51 13.8 15.7 12.99 15.7 12zM12.95 16.76C12.95 15.77 13.76 14.96 14.75 14.96C15.74 14.96 16.55 15.77 16.55 16.76C16.55 17.76 15.74 18.56 14.75 18.56C13.76 18.56 12.95 17.76 12.95 16.76zM7.45 16.76C7.45 15.77 8.26 14.96 9.25 14.96C10.24 14.96 11.05 15.77 11.05 16.76C11.05 17.76 10.24 18.56 9.25 18.56C8.26 18.56 7.45 17.76 7.45 16.76zM4.7 12C4.7 11.01 5.51 10.2 6.5 10.2C7.49 10.2 8.3 11.01 8.3 12C8.3 12.99 7.49 13.8 6.5 13.8C5.51 13.8 4.7 12.99 4.7 12zM7.45 7.24C7.45 6.24 8.26 5.44 9.25 5.44C10.24 5.44 11.05 6.24 11.05 7.24C11.05 8.23 10.24 9.04 9.25 9.04C8.26 9.04 7.45 8.23 7.45 7.24zM12.95 7.24C12.95 6.24 13.76 5.44 14.75 5.44C15.74 5.44 16.55 6.24 16.55 7.24C16.55 8.23 15.74 9.04 14.75 9.04C13.76 9.04 12.95 8.23 12.95 7.24z',
    ),
  ],
  'tawa-griddle': (p) => [
    round(10, 14, 7.5, p),
    round(10, 14, 4, p),
    dot(8.5, 13),
    dot(11.5, 15.5),
    path('M15.3 8.7L20.5 3.5'),
  ],
  'belan-board': (p) => [
    path('M3 14.5C3 10 21 10 21 14.5S3 19 3 14.5Z'),
    rect(7, 3.5, 10, 5, R(2.5, p, 2.5)),
    path('M2.5 6L7 6'),
    path('M17 6L21.5 6'),
    path('M7.6 17.49L6.5 20.5'),
    path('M16.4 17.49L17.5 20.5'),
  ],
  kadai: () => [
    path('M4 8.5L20 8.5C20 14.5 16.5 18.5 12 18.5S4 14.5 4 8.5Z'),
    path('M4 8.5C1.5 5 6 3.5 7.5 8.5'),
    path('M20 8.5C22.5 5 18 3.5 16.5 8.5'),
    path('M8 13C9 14.5 10.5 15.5 12 15.5'),
  ],
  'tiffin-carrier': (p) => [
    rect(6.5, 8, 11, 13.5, R(2, p, 5.5)),
    path('M6.5 12.5L17.5 12.5'),
    path('M6.5 17L17.5 17'),
    pline(
      [
        [3.5, 19],
        [3.5, 5.5],
        [20.5, 5.5],
        [20.5, 19],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M9.5 5.5C9.5 1.5 14.5 1.5 14.5 5.5'),
  ],
  'spice-scoop': () => [
    path('M3 13L15 13C15 17 12.5 19.5 9 19.5S3 17 3 13Z'),
    path('M4.5 13C5.5 7 12.5 7 13.5 13'),
    path('M14.61 15.54L21 10'),
    dot(16, 5.5),
    dot(19, 7),
  ],
  'idli-stand': (p) => [
    round(12, 4, 1.5, p),
    path('M12 5.5L12 21.5'),
    path('M4 9L20 9M4 9C4 12.5 10 12.5 10 9M14 9C14 12.5 20 12.5 20 9'),
    path('M4 16L20 16M4 16C4 19.5 10 19.5 10 16M14 16C14 19.5 20 19.5 20 16'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'masala-box': P(2, ['rattle'], rattle(1, [12, 12], 0.8)),
  'tawa-griddle': P(5, ['rattle'], rattle(ALL, [11.5, 12.5], 0.8)),
  'belan-board': P(6, ['bounce'], lift([1, 2, 3], [12, 6], 1.5)),
  kadai: P(4, ['rattle'], rattle(ALL, [12, 18.5], 0.8)),
  'tiffin-carrier': P(5, ['sway'], swing(ALL, [12, 2.5], 5)),
  'spice-scoop': P(5, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'idli-stand': P(4, ['bounce'], lift(ALL, [12, 21.5], 1)),
}
