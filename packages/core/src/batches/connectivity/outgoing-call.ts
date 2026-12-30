// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'outgoing-call': 'connectivity',
  'missed-call': 'connectivity',
  'conference-call': 'connectivity',
  'video-call': 'connectivity',
  'call-forward': 'connectivity',
  'call-hold': 'connectivity',
  'dial-pad': 'connectivity',
  'esim-chip': 'connectivity',
  'sim-tray': 'connectivity',
  'phone-case': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'outgoing-call': (p) => [
    path(
      'M5 3.5L8.5 3.5L10.3 8L8 9.7C9.4 12.6 11.4 14.6 14.3 16L16 13.7L20.5 15.5L20.5 19C20.5 19.9 19.9 20.5 19 20.5C9.5 20.5 3.5 13 3.5 5C3.5 4.1 4.1 3.5 5 3.5Z',
    ),
    path('M14.5 9.5L20.21 3.79'),
    pline(
      [
        [16, 3.5],
        [20.5, 3.5],
        [20.5, 8],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'missed-call': () => [
    path(
      'M5 3.5L8.5 3.5L10.3 8L8 9.7C9.4 12.6 11.4 14.6 14.3 16L16 13.7L20.5 15.5L20.5 19C20.5 19.9 19.9 20.5 19 20.5C9.5 20.5 3.5 13 3.5 5C3.5 4.1 4.1 3.5 5 3.5Z',
    ),
    path('M14.5 4L20 9.5'),
    path('M20 4L14.5 9.5'),
  ],
  'conference-call': (p) => [
    round(12, 7, 3.5, p),
    round(5, 9.5, 2, p),
    round(19, 9.5, 2, p),
    path('M6.5 20.5L6.5 19C6.5 16 9 14.5 12 14.5S17.5 16 17.5 19L17.5 20.5'),
    path('M2.5 18L2.5 17C2.5 15.2 3.8 14 5.7 14M21.5 18L21.5 17C21.5 15.2 20.2 14 18.3 14'),
  ],
  'video-call': (p) => [
    rect(2.5, 6, 13.5, 12, R(2.5, p, 6)),
    poly(
      [
        [16, 10],
        [21.5, 7],
        [21.5, 17],
        [16, 14],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    round(9.5, 10.5, 2, p),
    path('M5.8 15.5C6.3 13.5 7.8 13 9.25 13S12.2 13.5 12.7 15.5'),
  ],
  'call-forward': (p) => [
    path(
      'M5 3.5L8.5 3.5L10.3 8L8 9.7C9.4 12.6 11.4 14.6 14.3 16L16 13.7L20.5 15.5L20.5 19C20.5 19.9 19.9 20.5 19 20.5C9.5 20.5 3.5 13 3.5 5C3.5 4.1 4.1 3.5 5 3.5Z',
    ),
    path('M13.5 7L20.59 7'),
    pline(
      [
        [17.5, 3.5],
        [21, 7],
        [17.5, 10.5],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'call-hold': () => [
    path(
      'M5 3.5L8.5 3.5L10.3 8L8 9.7C9.4 12.6 11.4 14.6 14.3 16L16 13.7L20.5 15.5L20.5 19C20.5 19.9 19.9 20.5 19 20.5C9.5 20.5 3.5 13 3.5 5C3.5 4.1 4.1 3.5 5 3.5Z',
    ),
    path('M15.5 3.5L15.5 9.5'),
    path('M19.5 3.5L19.5 9.5'),
  ],
  'dial-pad': (p) => [
    path(
      'M6 3.3c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2zM12 3.3c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2zM18 3.3c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2z',
    ),
    path(
      'M6 8.8c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2zM12 8.8c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2zM18 8.8c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2z',
    ),
    path(
      'M6 14.3c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2zM12 14.3c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2zM18 14.3c0.66 0 1.2 0.54 1.2 1.2s-0.54 1.2 -1.2 1.2s-1.2 -0.54 -1.2 -1.2s0.54 -1.2 1.2 -1.2z',
    ),
    round(12, 20.5, 1, p),
  ],
  'esim-chip': (p) => [
    rect(5.5, 5.5, 13, 13, R(2.5, p, 6.5)),
    path('M9.5 9L13 9L14.5 11L14.5 15L9.5 15Z'),
    path('M9 5.5L9 2.5M15 5.5L15 2.5M9 18.5L9 21.5M15 18.5L15 21.5'),
    path('M5.5 9L2.5 9M5.5 15L2.5 15M18.5 9L21.5 9M18.5 15L21.5 15'),
  ],
  'sim-tray': (p) => [
    path('M6 2.5L18 2.5A2 2 0 0 1 20 4.5L20 17.5A4 4 0 0 1 16 21.5L8 21.5A4 4 0 0 1 4 17.5L4 4.5A2 2 0 0 1 6 2.5Z'),
    poly(
      [
        [8, 6],
        [13.5, 6],
        [16, 9],
        [16, 15],
        [8, 15],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    dot(12, 18.5),
  ],
  'phone-case': (p) => [
    rect(4, 2.5, 14, 19, R(4.5, p, 7)),
    rect(7, 5.5, 6, 6, R(2, p, 3)),
    dot(10, 8.5),
    path('M20.5 7L20.5 11'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'outgoing-call': P(3, ['outgoing'], ...stagger([1, 2], { x: 1, y: -1 })),
  'missed-call': P(3, ['shake'], rattle([1, 2], [17, 7], 0.8)),
  'conference-call': P(5, ['talk'], lift(0, [12, 10.5], 0.8)),
  'video-call': P(4, ['pulse'], pop(1, [16, 12], 0.12)),
  'call-forward': P(3, ['forward'], ...stagger([1, 2], { x: 1, y: 0 })),
  'call-hold': P(3, ['pulse'], pop([1, 2], [17.5, 6.5], 0.12)),
  'dial-pad': P(4, ['press'], press(1, [12, 10], 0.9)),
  'esim-chip': P(4, ['pulse'], pop(1, [12, 12], 0.15)),
  'sim-tray': P(3, ['slide'], lift(ALL, [12, 2.5], 1)),
  'phone-case': P(4, ['flip'], pop(1, [10, 8.5], 0.1)),
}
