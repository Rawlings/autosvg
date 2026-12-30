// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'polysomnography-recorder': 'medical',
  'actigraph-watch': 'medical',
  'oral-sleep-appliance': 'medical',
  'surgical-scalpel-handle': 'medical',
  hemostat: 'medical',
  'needle-holder': 'medical',
  'surgical-scissors': 'medical',
  'tissue-forceps': 'medical',
  retractor: 'medical',
  'surgical-clamp': 'medical',
  'curved-suture-needle': 'medical',
  'skin-stapler': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'polysomnography-recorder': (p) => [
    rect(3.5, 10, 17, 11, R(2.5, p, 5.5)),
    path('M6.5 15.5L9 15.5L10.5 13L13 18L14.5 15.5L17.5 15.5'),
    path('M7 10L7 8.5C7 7 5 7.5 5 6M12 10L12 6M17 10L17 8.5C17 7 19 7.5 19 6'),
    round(5, 4.5, 1.5, p),
    round(12, 4.5, 1.5, p),
    round(19, 4.5, 1.5, p),
  ],
  'actigraph-watch': (p) => [
    rect(5.5, 6, 13, 12, R(4, p, 6)),
    path('M8.53 6.12L9.5 2.5L14.5 2.5L15.47 6.12'),
    path('M8.53 17.88L9.5 21.5L14.5 21.5L15.47 17.88'),
    path('M9 13L9 11M12 15L12 9M15 13.5L15 10.5'),
  ],
  'oral-sleep-appliance': () => [
    path('M3.5 2.5C3.5 7 7 10 12 10S20.5 7 20.5 2.5L17 2.5C17 5 15 6.5 12 6.5S7 5 7 2.5Z'),
    path('M3.5 14C3.5 18.2 7 21.5 12 21.5S20.5 18.2 20.5 14L17 14C17 16.5 15 18 12 18S7 16.5 7 14Z'),
    path('M5.5 7.68L5.5 14'),
    path('M18.5 7.68L18.5 14'),
  ],
  'surgical-scalpel-handle': (p) => [
    poly(
      [
        [13, 7.96],
        [16.54, 11.5],
        [6.64, 21.4],
        [3.1, 17.86],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    poly(
      [
        [13.88, 8.85],
        [20.25, 2.48],
        [20.25, 6.02],
        [15.65, 10.62],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8.4 12.56L11.94 16.1'),
    path('M6.28 14.68L9.82 18.22'),
  ],
  hemostat: (p) => [
    round(7, 18.5, 2.5, p),
    round(17, 18.5, 2.5, p),
    path('M8.37 16.41L12 11L15.63 16.41'),
    path('M12 11C12 7 13.5 4 17.5 2.5'),
    path('M10 16.5L14 16.5'),
  ],
  'needle-holder': (p) => [
    round(7, 18.5, 2.5, p),
    round(17, 18.5, 2.5, p),
    path('M8.37 16.41L13 10.5L13 7.5'),
    path('M15.63 16.41L11 10.5L11 7.5'),
    path('M5.5 3C5.5 9 18.5 9 18.5 3'),
  ],
  'surgical-scissors': (p) => [
    round(6.5, 18, 3, p),
    round(17.5, 18, 3, p),
    path('M8.5 15.8L14 9.5C16 7.2 17 5 17 2.5'),
    path('M15.5 15.8L10 9.5C8 7.2 7 5 7 2.5'),
    dot(12, 12),
  ],
  'tissue-forceps': () => [
    path('M11 21.5C6.5 18 5 11 7 3L10.5 5'),
    path('M13 21.5C17.5 18 19 11 17 3L13.5 5'),
    path('M11 21.5L13 21.5'),
    path('M6.17 11L9.5 11'),
    path('M14.5 11L17.83 11'),
  ],
  retractor: (p) => [
    rect(9.5, 14, 5, 7.5, R(2, p, 2.5)),
    path('M12 14L12 9'),
    path('M6 9L16 9'),
    path('M6 9L6 5C6 2.3 9 2.3 9 5M11 9L11 5C11 2.3 14 2.3 14 5M16 9L16 5C16 2.3 19 2.3 19 5'),
  ],
  'surgical-clamp': (p) => [
    round(7, 18.5, 2.5, p),
    round(17, 18.5, 2.5, p),
    path('M8.47 16.48L13.5 9.8C16 6.5 16.5 3 12 3'),
    path('M15.53 16.48L10.5 9.8C8 6.5 7.5 3 12 3'),
  ],
  'curved-suture-needle': (p) => [
    path('M3.5 10C3.5 16 7.3 21 12 21S20.5 16 20.5 9.5'),
    round(4, 8.5, 1.5, p),
    path('M4.83 7.25C8.5 1 10.5 8 13.5 6S16.5 3 18 3.5'),
  ],
  'skin-stapler': () => [
    path(
      'M3.5 10.5C3.5 8.5 4.2 6.5 5 4.8C5.4 3.9 6 3.5 7 3.5L13 3.5C17 3.5 20.5 5.5 20.5 8.5L20.5 13L15.5 13L17.5 21L13 21L11 13L6 13C4.5 13 3.5 12 3.5 10.5Z',
    ),
    path('M3.5 21L3.5 17L8.5 17L8.5 21'),
    path('M9 8L14 8'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'polysomnography-recorder': P(
    6,
    ['record'],
    pop([3, 4, 5], [12, 4.5], 0.2),
    on(1, [12, 15.5], pulse(1, { t: 0.3, w: 0.7, x: 1 })),
  ),
  'actigraph-watch': P(4, ['track'], pop(3, [12, 12], 0.2), on(0, [12, 12], wave(1, { n: 2, r: 5 }))),
  'oral-sleep-appliance': P(
    4,
    ['fit'],
    lift(0, [12, 6.25], 1),
    on(1, [12, 17.75], pulse(1, { t: 0.2, w: 0.8, y: -0.8 })),
  ),
  'surgical-scalpel-handle': P(4, ['incise'], lift(ALL, [20.25, 3.19], 1.5), swing(1, [17.17, 6.8], 5)),
  hemostat: P(5, ['clamp'], swing(0, [12, 11], -5), swing(1, [12, 11], 5), lift(3, [14.75, 6.75], -0.8)),
  'needle-holder': P(
    5,
    ['stitch'],
    swing(4, [12, 7.5], 15),
    on([0, 1], [12, 18.5], pulse(1, { t: 0, w: 0.6, y: -0.8 })),
  ),
  'surgical-scissors': P(5, ['snip'], swing([0, 2], [12, 11.8], -8), swing([1, 3], [12, 11.8], 8)),
  'tissue-forceps': P(5, ['pinch'], swing([0, 3], [12, 21.5], 4), swing([1, 4], [12, 21.5], -4)),
  retractor: P(4, ['pull'], lift(ALL, [12.5, 21.5], 1), swing(3, [12, 9], 6)),
  'surgical-clamp': P(4, ['clamp'], swing([0, 2], [12, 12], -6), swing([1, 3], [12, 12], 6)),
  'curved-suture-needle': P(3, ['sew'], swing([0, 1], [12, 12], 20), on(2, [4.83, 3.37], wave(1, { n: 2, r: 6 }))),
  'skin-stapler': P(3, ['staple'], press([0, 2], [12, 3.5], 1.2), lift(1, [6, 19], -1)),
}
