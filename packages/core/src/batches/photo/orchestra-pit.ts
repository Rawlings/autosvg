// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'orchestra-pit': 'photo',
  'balcony-box': 'photo',
  'theater-seat': 'photo',
  'usher-torch': 'photo',
  playbill: 'photo',
  'opera-glasses': 'photo',
  'ticket-stub': 'photo',
  'box-office': 'photo',
  marquee: 'photo',
}

export const recipes: Record<string, Recipe> = {
  'orchestra-pit': (p) => [
    path('M2.5 5L4.5 5L4.5 19L19.5 19L19.5 5L21.5 5'),
    round(9, 14.5, 1.5, p),
    round(14.5, 13.5, 1.5, p),
    path('M10.5 14.5L10.5 8.5L16 7.5L16 13.5'),
  ],
  'balcony-box': () => [
    path('M5 13.5V8.5C5 5 8 3 12 3S19 5 19 8.5V13.5'),
    path('M3 13.5H21C21 18 17 21 12 21S3 18 3 13.5z'),
    path('M12 3C12 7.5 9.5 10 5 11M12 3C12 7.5 14.5 10 19 11'),
    path('M9 13.5L9 20.57'),
    path('M15 13.5L15 20.57'),
  ],
  'theater-seat': (p) => [
    rect(7, 2.5, 10, 11, R(4, p, 5)),
    rect(6, 13.5, 12, 4, R(1.5, p, 2)),
    path('M6 15.5H3.5V10.5M18 15.5H20.5V10.5'),
    path('M8 17.5L7 21.5'),
    path('M16 17.5L17 21.5'),
  ],
  'usher-torch': (p) => [
    poly(
      [
        [12.06, 6.28],
        [17.72, 11.94],
        [13.47, 13.35],
        [10.65, 10.53],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [10.65, 10.53],
        [13.47, 13.35],
        [6.05, 20.78],
        [3.22, 17.95],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M9.94 14.06L8.17 15.83'),
    path('M16.66 7.34L17.72 6.28M13.83 5.22L14.18 3.45M18.78 10.17L20.55 9.82'),
  ],
  playbill: (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M4.5 6.5L19.5 6.5'),
    path('M7.5 9.5H16.5V13C16.5 16 14.5 17.5 12 17.5S7.5 16 7.5 13z'),
    dot(10.5, 12),
    dot(13.5, 12),
    path('M10.5 14.5C11.5 15.3 12.5 15.3 13.5 14.5'),
  ],
  'opera-glasses': (p) => [
    poly(
      [
        [4.5, 4],
        [9, 4],
        [10.5, 14.5],
        [2.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [15, 4],
        [19.5, 4],
        [21.5, 14.5],
        [13.5, 14.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M9.5 8L14.5 8M10 11L14 11'),
    path('M17.5 14.5L17.5 20.5'),
  ],
  'ticket-stub': (p) => [
    poly(
      [
        [3.5, 5.5],
        [18, 5.5],
        [21, 7.5],
        [18, 9.5],
        [21, 12],
        [18, 14.5],
        [21, 16.5],
        [18, 18.5],
        [3.5, 18.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 10L14 10'),
    path('M7 14L12 14'),
  ],
  'box-office': () => [
    path('M3 7L5 3H19L21 7C19.5 9 16.5 9 15 7C13.5 9 10.5 9 9 7C7.5 9 4.5 9 3 7z'),
    path('M4.5 8.23L4.5 21L19.5 21L19.5 8.23'),
    path('M8.5 17V14C8.5 10.5 15.5 10.5 15.5 14V17'),
    path('M4.5 17L19.5 17'),
  ],
  marquee: (p) => [
    rect(2.5, 7.5, 19, 10, R(1.5, p, 5)),
    path('M6.5 12.5L17.5 12.5'),
    path('M6.5 17.5V21M17.5 17.5V21'),
    dot(6, 4),
    dot(12, 3.5),
    dot(18, 4),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'orchestra-pit': P(4, ['bounce'], lift([1, 2, 3], [11.75, 11.75], 1)),
  'balcony-box': P(5, ['press'], pop(2, [12, 3], 0.06)),
  'theater-seat': P(5, ['press'], press(1, [12, 15.5], 1)),
  'usher-torch': P(4, ['glow'], pop(3, [16, 8], 0.1)),
  playbill: P(6, ['swing'], swing(ALL, [4.5, 12], 3)),
  'opera-glasses': P(4, ['look'], swing(ALL, [17.5, 20.5], 6)),
  'ticket-stub': P(3, ['swing'], swing(ALL, [3.5, 12], 4)),
  'box-office': P(4, ['press'], pop(2, [12, 17], 0.06)),
  marquee: P(6, ['glow'], pop(3, [6, 4], 0.2), pop(4, [12, 3.5], 0.2), pop(5, [18, 4], 0.2)),
}
