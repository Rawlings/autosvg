// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'truss-rig': 'places',
  'turnstile-gate': 'places',
  'wristband-ticket': 'places',
  'lanyard-pass': 'places',
  'lectern-microphone': 'places',
  'smoke-machine': 'places',
  'laser-projector': 'places',
  'speaker-tower': 'places',
  'merch-booth': 'places',
  'coat-check-tag': 'places',
}

export const recipes: Record<string, Recipe> = {
  'truss-rig': (p) => [
    path('M2.5 3.5L21.5 3.5'),
    path('M2.5 8.5L21.5 8.5M2.5 8.5L6.25 3.5L10 8.5L14 3.5L17.75 8.5L21.5 3.5'),
    path('M6.5 8.5L6.5 11M17.5 8.5L17.5 11'),
    poly(
      [
        [4.5, 11],
        [8.5, 11],
        [10, 17],
        [3, 17],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    poly(
      [
        [15.5, 11],
        [19.5, 11],
        [21, 17],
        [14, 17],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M6.5 19.5L6.5 21.5M17.5 19.5L17.5 21.5'),
  ],
  'turnstile-gate': (p) => [
    rect(3.5, 4, 6, 16, R(2, p, 3)),
    path('M9.5 9.5L21.5 9.5'),
    path('M9.5 9.5L17.5 17.5'),
    path('M3 20L12.5 20'),
    dot(6.5, 7),
  ],
  'wristband-ticket': (p) => [
    path('M6.5 15.5C4 14.5 2.5 13 2.5 11C2.5 7.7 6.75 5 12 5S21.5 7.7 21.5 11C21.5 13 20 14.5 17.5 15.5'),
    rect(6.5, 12.5, 11, 7, R(1.5, p, 3.5)),
    path('M9.5 16L14.5 16'),
  ],
  'lanyard-pass': (p) => [
    path('M6 2.5L12 10.5L18 2.5'),
    rect(6.5, 10.5, 11, 11, R(2, p, 5.5)),
    round(12, 14.5, 2, p),
    path('M9.5 18.5L14.5 18.5'),
  ],
  'lectern-microphone': (p) => [
    poly(
      [
        [3.5, 9],
        [20.5, 9],
        [18.5, 13],
        [5.5, 13],
      ],
      [0.75, 0.75, 0.75, 0.75],
      p,
    ),
    path('M8 13l1 8M16 13l-1 8'),
    path('M6 21L18 21'),
    path('M14 9L14 7C14 5 12.5 4.5 10.5 4.5'),
    round(8.5, 4.5, 2, p),
  ],
  'smoke-machine': (p) => [
    rect(3, 11, 9.5, 7.5, R(2, p, 3.75)),
    path('M12.5 13L14.5 13L14.5 16.5L12.5 16.5'),
    path('M5 11L5 8.5L10 8.5L10 11'),
    path(
      'M16 11C14.2 11 13.5 8.8 15 7.8C14.7 5.8 16.5 4.8 18 5.5C19.2 4.5 20.7 5.3 20.6 7.1C21.6 8.5 20.8 11 18.9 10.5C18.1 11.5 16.7 11.8 16 11Z',
    ),
  ],
  'laser-projector': (p) => [
    rect(2.5, 13, 9.5, 8, R(2, p, 4)),
    round(7.5, 17, 2, p),
    path('M15 13.5L21.5 4'),
    path('M15 16L21.5 12.5'),
    path('M15 18.5L21.5 19.5'),
  ],
  'speaker-tower': (p) => [
    rect(6.5, 2.5, 11, 19, R(2, p, 5.5)),
    round(12, 6.5, 1.5, p),
    round(12, 11, 1.5, p),
    round(12, 16.5, 2.5, p),
  ],
  'merch-booth': (p) => [
    path(
      'M9 2.5L5 5L6.5 8.2L8.5 7.5L8.5 13L15.5 13L15.5 7.5L17.5 8.2L19 5L15 2.5C14.5 3.5 13.5 4.2 12 4.2S9.5 3.5 9 2.5Z',
    ),
    rect(2.5, 16, 19, 2.5, R(0.75, p, 1.25)),
    path('M5 18.5L5 21.5'),
    path('M19 18.5L19 21.5'),
  ],
  'coat-check-tag': (p) => [
    path('M12 7C9 6 8.5 2.5 12 2.5S15 6 12 7Z'),
    rect(4.5, 7, 15, 14.5, R(3, p, 7.25)),
    dot(12, 10),
    path('M12 14.5L12 14C12 13.2 13.5 13.2 13.5 12S10.5 10.8 10.5 12.5M12 14.5L16.5 18L7.5 18Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'truss-rig': P(6, ['flicker'], flicker(5, [12, 20.5])),
  'turnstile-gate': P(5, ['swing'], swing([1, 2], [9.5, 9.5], 15)),
  'wristband-ticket': P(3, ['swing'], swing(ALL, [12, 12.25], 8)),
  'lanyard-pass': P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'lectern-microphone': P(5, ['swing'], swing([3, 4], [14, 9], 6)),
  'smoke-machine': P(4, ['lift'], lift(3, [17.61, 8.26], 0.8)),
  'laser-projector': P(5, ['flicker'], flicker([2, 3, 4], [15, 16])),
  'speaker-tower': P(4, ['pop'], pop(3, [12, 16.5], 0.15)),
  'merch-booth': P(4, ['swing'], swing(0, [12, 2.5], 6)),
  'coat-check-tag': P(4, ['swing'], swing(ALL, [12, 4], 8)),
}
