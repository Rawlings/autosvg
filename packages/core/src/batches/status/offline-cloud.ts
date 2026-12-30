// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'offline-cloud': 'status',
  'sync-cloud': 'status',
  'hourglass-timer': 'status',
  'verified-badge': 'status',
  'warning-octagon': 'status',
  'presence-dot': 'status',
}

export const recipes: Record<string, Recipe> = {
  'offline-cloud': () => [
    path(
      'M7 19.5C4.9 19.5 3.25 17.8 3.25 15.75C3.25 14 4.4 12.6 5.99 12.14C6 9 8.6 6.6 11.7 6.6C14.4 6.6 16.6 8.5 17.22 11.06C19.3 11.3 20.75 13.1 20.75 15.25C20.75 17.6 18.9 19.5 16.5 19.5Z',
    ),
    path('M3.5 3.5L20.5 20.5'),
  ],
  'sync-cloud': (p) => [
    path('M7 19.5A3.75 3.75 0 0 1 5.99 12.14A5.75 5.75 0 1 1 17.22 11.06A4.25 4.25 0 0 1 16.5 19.5Z'),
    path('M10 16.5L10 10.71'),
    pline(
      [
        [8, 12.5],
        [10, 10.5],
        [12, 12.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M14.5 10.5L14.5 16.29'),
    pline(
      [
        [12.5, 14.5],
        [14.5, 16.5],
        [16.5, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'hourglass-timer': () => [
    path('M5 2.5L19 2.5'),
    path('M5 21.5L19 21.5'),
    path('M7 2.5L7 5.5C7 8 10 10 12 12C14 10 17 8 17 5.5L17 2.5'),
    path('M7 21.5L7 18.5C7 16 10 14 12 12C14 14 17 16 17 18.5L17 21.5'),
    path('M10.5 18.5L13.5 18.5'),
    path('M9.5 6.5L14.5 6.5'),
  ],
  'verified-badge': (p) => [
    poly(
      [
        [12, 2.4],
        [15.06, 4.61],
        [18.8, 5.2],
        [19.39, 8.94],
        [21.6, 12],
        [19.39, 15.06],
        [18.8, 18.8],
        [15.06, 19.39],
        [12, 21.6],
        [8.94, 19.39],
        [5.2, 18.8],
        [4.61, 15.06],
        [2.4, 12],
        [4.61, 8.94],
        [5.2, 5.2],
        [8.94, 4.61],
      ],
      [1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8],
      p,
    ),
    pline(
      [
        [8.5, 12.2],
        [11, 14.7],
        [15.5, 9.7],
      ],
      [0, 1, 0],
      p,
    ),
  ],
  'warning-octagon': (p) => [
    poly(
      [
        [8, 3],
        [16, 3],
        [21, 8],
        [21, 16],
        [16, 21],
        [8, 21],
        [3, 16],
        [3, 8],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 7.5L12 13'),
    dot(12, 16.5),
  ],
  'presence-dot': (p) => [
    round(10, 7.5, 4, p),
    path('M3 20.5C3 16.5 6 14.5 10 14.5C11.2 14.5 12.2 14.7 13 15.1'),
    round(17.5, 17.5, 3.5, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'offline-cloud': withStates(P(2, ['fade', 'online'], swing(1, [12, 12], 8), on(1, ramp(2, { a: -1 }))), ['online']),
  'sync-cloud': P(5, ['sync'], lift([1, 2], [10, 13.6], 1)),
  'hourglass-timer': P(6, ['flip'], swing(ALL, [12, 12], 14)),
  'verified-badge': P(2, ['stamp'], pop(ALL, [12, 12], 0.1)),
  'warning-octagon': P(3, ['alert'], rattle(ALL, [12, 12], 1)),
  'presence-dot': withStates(P(3, ['blink', 'busy'], pop(2, [17.5, 17.5], 0.15)), ['busy'], ['M16 17.5L19 17.5']),
}
