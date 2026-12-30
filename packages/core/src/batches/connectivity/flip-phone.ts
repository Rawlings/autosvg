// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'flip-phone': 'connectivity',
  'feature-phone': 'connectivity',
  'satellite-phone': 'connectivity',
  'phone-booth': 'connectivity',
  'headset-mic': 'connectivity',
  'call-center-headset': 'connectivity',
  switchboard: 'connectivity',
  'phone-cord': 'connectivity',
  'voicemail-reels': 'connectivity',
  'incoming-call': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'flip-phone': (p) => [
    rect(6.5, 2.5, 11, 9.5, R(2.5, p, 4.75)),
    rect(6.5, 12, 11, 9.5, R(2.5, p, 4.75)),
    rect(9, 5, 6, 4.5, R(0.5, p, 2.25)),
    dot(9.5, 15.5),
    dot(14.5, 15.5),
    dot(9.5, 18.5),
    dot(14.5, 18.5),
  ],
  'feature-phone': (p) => [
    rect(6.5, 2.5, 11, 19, R(3.5, p, 5.5)),
    rect(9, 5.5, 6, 6, R(0.5, p, 3)),
    dot(9.5, 15),
    dot(12, 15),
    dot(14.5, 15),
    dot(9.5, 18),
    dot(12, 18),
    dot(14.5, 18),
  ],
  'satellite-phone': (p) => [
    rect(3.5, 8, 10.5, 13.5, R(2.5, p, 5.25)),
    rect(10, 2.5, 3, 5.5, R(1.5, p, 1.5)),
    rect(6, 10.5, 5.5, 4, R(0.5, p, 2)),
    dot(7, 18),
    dot(10.5, 18),
    path('M16 5Q18 6.5 17.5 9M18 2.8Q20.5 5.5 20 9.5'),
  ],
  'phone-booth': (p) => [
    path('M5 7c0-6 14-6 14 0z'),
    rect(6, 7, 12, 14.5, R(0.5, p, 6)),
    path('M9.5 10.5C8.5 14 11 17.5 14.5 18L15.5 15.5L13.5 14.5L12.5 15.5C11.5 15 11 14 11 13L12 12.3L11.5 10Z'),
    path('M4 21.5L20 21.5'),
  ],
  'headset-mic': (p) => [
    path('M5.25 12L5.25 10C5.25 1 18.75 1 18.75 10L18.75 12'),
    rect(3, 12, 4.5, 6.5, R(2, p, 2.25)),
    rect(16.5, 12, 4.5, 6.5, R(2, p, 2.25)),
    path('M18.75 18.5C18.75 20.3 16.75 20.8 14.5 20.8'),
    rect(10.5, 19.5, 4, 2, R(1, p, 1)),
  ],
  'call-center-headset': (p) => [
    round(12, 10, 4.5, p),
    path('M4 21.5C4 18.5 7.5 17.5 12 17.5S20 18.5 20 21.5'),
    path('M6.25 8.5C6.25 1 17.75 1 17.75 8.5'),
    rect(5, 8.5, 2.5, 4, R(1.2, p, 1.25)),
    rect(16.5, 8.5, 2.5, 4, R(1.2, p, 1.25)),
    path('M17.75 12.5C17.75 14 16.25 14.8 13.91 14.08'),
  ],
  switchboard: (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    dot(7.5, 7.5),
    dot(12, 7.5),
    dot(16.5, 7.5),
    path('M3 11.5L21 11.5'),
    path('M7.15 7.15C7.5 16.5 16.5 11.5 16.15 17.15'),
    dot(16.5, 17.5),
  ],
  'phone-cord': () => [
    path(
      'M3 4.5C5 4.5 6 5 6 7C3 9 4 12.5 7 11S10 6 7 7S5 14.5 9 15S14 9 11 9S9.5 17 14 17S18.5 12 16 11.5S14 16 17 18.5S21 20 21 19.5',
    ),
  ],
  'voicemail-reels': (p) => [round(7, 12, 4.5, p), round(17, 12, 4.5, p), path('M7 16.5L17 16.5')],
  'incoming-call': (p) => [
    path(
      'M5 3.5L8.5 3.5L10.3 8L8 9.7A11 11 0 0 0 14.3 16L16 13.7L20.5 15.5L20.5 19A1.5 1.5 0 0 1 19 20.5C10 20.5 3.5 14 3.5 5A1.5 1.5 0 0 1 5 3.5Z',
    ),
    path('M20.5 3.5L14.79 9.21'),
    pline(
      [
        [14.5, 5],
        [14.5, 9.5],
        [19, 9.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'flip-phone': P(7, ['ring'], rattle(ALL, [12, 12], 0.8)),
  'feature-phone': P(8, ['ring'], rattle(ALL, [12, 21.5], 0.8)),
  'satellite-phone': P(6, ['pulse'], pop(5, [17.5, 6], 0.1)),
  'phone-booth': P(4, ['ring'], rattle(2, [12.39, 14], 0.8)),
  'headset-mic': P(5, ['bob'], swing(ALL, [12, 12.38], 5)),
  'call-center-headset': P(6, ['talk'], swing(ALL, [12, 21], 4)),
  switchboard: P(7, ['patch'], lift([5, 6], [12.07, 12.57], 0.9)),
  'phone-cord': P(1, ['sway'], swing(ALL, [3, 4.5], 5)),
  'voicemail-reels': P(3, ['spin'], pop(0, [7, 12], 0.1), pop(1, [17, 12], 0.1)),
  'incoming-call': P(3, ['incoming'], ...stagger([1, 2], { x: -1, y: 1 })),
}
