// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'secure-usb': 'safety',
  'security-certificate': 'safety',
  'vault-safe': 'safety',
  lockbox: 'safety',
  'key-card-reader': 'safety',
  'zero-day-bomb': 'safety',
  'secret-file': 'safety',
  'access-badge-lanyard': 'safety',
  'captcha-puzzle': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'secure-usb': (p) => [
    rect(6.5, 8.5, 11, 13, R(2.5, p, 5.5)),
    rect(8.5, 3, 7, 5.5, R(0.5, p, 2.75)),
    rect(9, 14, 6, 4.5, R(1, p, 2.25)),
    path('M10.2 14L10.2 12.8A1.8 1.8 0 0 1 13.8 12.8L13.8 14'),
  ],
  'security-certificate': (p) => [
    pline(
      [
        [10, 18.5],
        [3, 18.5],
        [3, 3.5],
        [21, 3.5],
        [21, 9],
      ],
      [0, 1.5, 1.5, 1.5, 0],
      p,
    ),
    path('M6.5 8L15 8'),
    path('M6.5 12L10 12'),
    path('M17 12L21.2 13.6L21.2 16.2C21.2 18.7 19.5 20.3 17 21.3C14.5 20.3 12.8 18.7 12.8 16.2L12.8 13.6Z'),
    path('M15.3 16.4L16.6 17.7L18.9 15.4'),
  ],
  'vault-safe': (p) => [
    rect(3, 3, 18, 16, R(2.5, p, 8)),
    round(12, 11, 4.5, p),
    path('M12 6.5L12 15.5'),
    path('M7.5 11L16.5 11'),
    path('M6.5 19L6.5 21'),
    path('M17.5 19L17.5 21'),
  ],
  lockbox: (p) => [
    rect(3, 8.5, 18, 12, R(2.5, p, 6)),
    path('M8.5 8.5L8.5 6A2 2 0 0 1 10.5 4L13.5 4A2 2 0 0 1 15.5 6L15.5 8.5'),
    path('M3 12.5L21 12.5'),
    round(12, 16.5, 1.5, p),
  ],
  'key-card-reader': (p) => [
    rect(3, 13.5, 18, 8, R(2, p, 4)),
    pline(
      [
        [7, 13.5],
        [7, 3],
        [17, 3],
        [17, 13.5],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M10 3L10 13.5'),
    dot(17, 17.5),
    path('M6.5 17.5L12 17.5'),
  ],
  'zero-day-bomb': (p) => [
    round(10.5, 14, 7.5, p),
    poly(
      [
        [15.78, 5.29],
        [18.96, 8.47],
        [15.78, 11.65],
        [12.6, 8.47],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M17.2 6.71C18.5 4.5 19.5 3.5 21 3.5'),
    path('M10.5 10.5C12 10.5 13 12 13 14S12 17.5 10.5 17.5S8 16 8 14S9 10.5 10.5 10.5Z'),
  ],
  'secret-file': (p) => [
    poly(
      [
        [3, 4.5],
        [9.5, 4.5],
        [12, 7.5],
        [21, 7.5],
        [21, 19.5],
        [3, 19.5],
      ],
      [2, 2, 2, 2, 2, 2],
      p,
    ),
    path(
      'M11 14.3C10.4 13.9 10 13.2 10 12.5C10 11.4 10.9 10.5 12 10.5S14 11.4 14 12.5C14 13.2 13.6 13.9 13 14.3L13.7 17L10.3 17Z',
    ),
  ],
  'access-badge-lanyard': (p) => [
    pline(
      [
        [6, 2.5],
        [12, 9],
        [18, 2.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    rect(10.5, 9, 3, 3, R(0.5, p, 1.5)),
    rect(6.5, 12, 11, 9.5, R(2, p, 4.75)),
    round(12, 15.5, 1.5, p),
    path('M10 19L14 19'),
  ],
  'captcha-puzzle': (p) => [
    path('M5 3L9.5 3C9.5 6.5 14.5 6.5 14.5 3L19 3L19 7.5C15.5 7.5 15.5 12.5 19 12.5L19 15L5 15Z'),
    path('M3 19.5L6 19.5M10 19.5L21 19.5'),
    round(8, 19.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'secure-usb': P(4, ['click'], press([2, 3], [12, 14.75], 0.9)),
  'security-certificate': P(5, ['pop'], pop([3, 4], [17, 16.65], 0.12)),
  'vault-safe': P(6, ['turn'], swing([1, 2, 3], [12, 11], 25)),
  lockbox: P(4, ['click'], press(3, [12, 16.5], 0.9)),
  'key-card-reader': P(5, ['swipe'], lift([1, 2], [12, 3], -0.8)),
  'zero-day-bomb': P(4, ['shake'], rattle(ALL, [10.5, 14], 0.8)),
  'secret-file': P(2, ['pulse'], pop(1, [12, 13.75], 0.15)),
  'access-badge-lanyard': P(5, ['sway'], swing(ALL, [12, 2.5], 6)),
  'captcha-puzzle': P(3, ['slide'], lift(2, [8, 19.5], 0.9)),
}
