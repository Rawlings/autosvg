// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  joystick: 'play',
  'arcade-cabinet': 'play',
  'vr-headset': 'play',
  'yo-yo': 'play',
  'spinning-top': 'play',
  'teddy-bear': 'play',
  'rubber-duck': 'play',
  'building-blocks': 'play',
  'rocking-horse': 'play',
  'toy-train': 'play',
}

export const recipes: Record<string, Recipe> = {
  joystick: (p) => [round(12, 6, 3.5, p), path('M12 9.5L12 15'), rect(4, 15, 16, 6, R(2, p, 3)), dot(7.5, 18)],
  'arcade-cabinet': (p) => [
    poly(
      [
        [6, 2.5],
        [18, 2.5],
        [18, 12.5],
        [20, 15],
        [20, 17],
        [18, 17],
        [18, 21.5],
        [6, 21.5],
        [6, 17],
        [4, 17],
        [4, 15],
        [6, 12.5],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M6 6L18 6'),
    rect(9, 8.5, 6, 4, R(0.8, p, 2)),
    path('M4 16L20 16'),
  ],
  'vr-headset': (p) => [
    path(
      'M3 11C3 9.3 4.3 8 6 8L18 8C19.7 8 21 9.3 21 11L21 18C21 19.1 20.1 20 19 20L15.5 20C14 20 13.7 17.5 12 17.5S10 20 8.5 20L5 20C3.9 20 3 19.1 3 18Z',
    ),
    path('M5.5 8C6 5 8.5 3.5 12 3.5S18 5 18.5 8'),
    round(8, 13, 2, p),
    round(16, 13, 2, p),
  ],
  'yo-yo': (p) => [round(10.5, 15, 6.5, p), round(10.5, 15, 2, p), path('M17 15V7'), round(17, 5, 2, p)],
  'spinning-top': () => [
    path('M12 8C16.5 8 20 9 20 11.5C20 14 15 18 12 21C9 18 4 14 4 11.5C4 9 7.5 8 12 8Z'),
    path('M12 3L12 8'),
    path('M4 11.5C5 13 8.5 14 12 14S19 13 20 11.5'),
  ],
  'teddy-bear': (p) => [
    round(12, 8, 4.5, p),
    round(7, 5, 2, p),
    round(17, 5, 2, p),
    path('M8.82 11.18C6.5 13 5.5 15 5.5 17C5.5 19.5 8.5 21 12 21S18.5 19.5 18.5 17C18.5 15 17.5 13 15.18 11.18'),
    dot(10.5, 7.5),
    dot(13.5, 7.5),
  ],
  'rubber-duck': () => [
    path(
      'M9.5 12C7.5 11 6.5 9.5 6.5 8A4.5 4.5 0 0 1 15.5 8C15.5 9.5 15 10.5 14 11.5C17.5 11.5 19.5 11 21.5 9C21.5 16 18 20.5 12 20.5C6.5 20.5 3.5 18 3.5 15.5S6 12 9.5 12Z',
    ),
    path('M6.5 7.5L3 8.5L7.03 9.86'),
    dot(11, 7.5),
  ],
  'building-blocks': (p) => [
    rect(3.5, 13, 8, 8, R(1.5, p, 4)),
    rect(12.5, 13, 8, 8, R(1.5, p, 4)),
    path('M7 10.5L12 2.5L17 10.5Z'),
  ],
  'rocking-horse': () => [
    path('M3 17C5.5 22 18.5 22 21 17'),
    path('M6.85 19.94L8.5 14'),
    path('M16.68 20.09L15 14'),
    path('M7 14L16.5 14L17 9L20.5 8L18 3.5L15 5L13.5 10L8 10C6 10 4.5 11 3.5 13.5'),
  ],
  'toy-train': (p) => [
    path('M3.5 14.5L3.5 4.5L11.5 4.5L11.5 14.5L3.5 14.5Z'),
    path('M11.5 8.5L18.5 8.5C19.6 8.5 20.5 9.4 20.5 10.5L20.5 14.5L11.5 14.5'),
    rect(15.5, 4, 3, 4.5, R(0.8, p, 1.5)),
    round(7.5, 17.5, 3, p),
    round(16.5, 17.5, 3, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  joystick: P(4, ['swing'], swing([0, 1], [12, 15], 14)),
  'arcade-cabinet': P(4, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'vr-headset': P(4, ['lift'], lift(ALL, [12, 11.75], 1)),
  'yo-yo': P(4, ['lift'], lift([0, 1], [10.5, 15], 1.5)),
  'spinning-top': P(3, ['swing'], swing(ALL, [12, 21], 10)),
  'teddy-bear': P(6, ['swing'], swing(ALL, [12, 21], 5)),
  'rubber-duck': P(3, ['rattle'], rattle(ALL, [12.25, 20.5], 0.8)),
  'building-blocks': P(3, ['lift'], lift(2, [12, 10.5], 1.5)),
  'rocking-horse': P(4, ['swing'], swing(ALL, [12, 12], 8)),
  'toy-train': P(5, ['rattle'], rattle(ALL, [12, 20.5], 0.8)),
}
