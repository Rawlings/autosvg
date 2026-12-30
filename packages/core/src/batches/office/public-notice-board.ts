// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'public-notice-board': 'office',
  'megaphone-cart': 'office',
  'petition-clipboard': 'office',
  'referendum-box': 'office',
}

export const recipes: Record<string, Recipe> = {
  'public-notice-board': (p) => [
    rect(3, 4, 18, 13, R(1.5, p, 6.5)),
    rect(6, 7, 4.5, 6.5, R(0.5, p, 2.25)),
    rect(13.5, 7, 4.5, 4, R(0.5, p, 2)),
    path('M7 17L7 21'),
    path('M17 17L17 21'),
  ],
  'megaphone-cart': (p) => [
    poly(
      [
        [6, 7.5],
        [18, 3],
        [18, 14],
        [6, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M10 11.65L10 17'),
    path('M3 17L21 17'),
    round(7, 19, 2, p),
    round(17, 19, 2, p),
  ],
  'petition-clipboard': (p) => [
    pline(
      [
        [9, 4.5],
        [5, 4.5],
        [5, 21],
        [19, 21],
        [19, 4.5],
        [15, 4.5],
      ],
      [0, 2, 2, 2, 2, 0],
      p,
    ),
    rect(9, 3, 6, 3.5, R(1, p, 1.75)),
    path('M8 10.5L16 10.5'),
    path('M8 13.5L16 13.5'),
    path('M8 17.5C9 15.5 10 15 10.2 16.7S11.4 17.5 12.2 16.5S13.5 16 13.7 16.5S15 17.3 16 16.5'),
  ],
  'referendum-box': (p) => [
    rect(4, 12, 16, 9, R(2, p, 4.5)),
    path('M8 12L16 12'),
    rect(7.5, 3, 9, 9, R(1, p, 4.5)),
    path('M10 7.5L11.5 9L14 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'public-notice-board': P(5, ['swing'], swing(1, [8.25, 7], 8)),
  'megaphone-cart': P(5, ['rattle'], rattle(0, [6, 9], 0.8)),
  'petition-clipboard': P(5, ['press'], press(4, [12, 16.66], 0.8)),
  'referendum-box': P(4, ['press'], press([2, 3], [12, 12], 1)),
}
