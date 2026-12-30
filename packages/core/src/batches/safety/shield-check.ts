// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'shield-check': 'safety',
  'shield-lock': 'safety',
  'shield-alert': 'safety',
  'shield-bug': 'safety',
  'padlock-shackle': 'safety',
  keyhole: 'safety',
  'skeleton-key': 'safety',
}

export const recipes: Record<string, Recipe> = {
  'shield-check': () => [
    path('M12 2.8L20 5.8L20 11.5C20 16.5 16.6 19.7 12 21.2C7.4 19.7 4 16.5 4 11.5L4 5.8Z'),
    path('M8.5 12L11 14.5L15.5 10'),
  ],
  'shield-lock': (p) => [
    path('M12 2.8L20 5.8L20 11.5C20 16.5 16.6 19.7 12 21.2C7.4 19.7 4 16.5 4 11.5L4 5.8Z'),
    rect(8.5, 11, 7, 5.5, R(1.5, p, 2.75)),
    path('M10 11L10 9.5A2 2 0 0 1 14 9.5L14 11'),
  ],
  'shield-alert': () => [
    path('M12 2.8L20 5.8L20 11.5C20 16.5 16.6 19.7 12 21.2C7.4 19.7 4 16.5 4 11.5L4 5.8Z'),
    path('M12 8L12 13'),
    dot(12, 16),
  ],
  'shield-bug': (p) => [
    path('M12 2.8L20 5.8L20 11.5C20 16.5 16.6 19.7 12 21.2C7.4 19.7 4 16.5 4 11.5L4 5.8Z'),
    rect(9.5, 9.5, 5, 7, R(2.5, p, 2.5)),
    path('M10.5 7.5L12 9.5L13.5 7.5'),
    path('M9.5 12L7 12M14.5 12L17 12M9.5 14.5L7.5 16M14.5 14.5L16.5 16'),
  ],
  'padlock-shackle': (p) => [
    rect(5, 12, 14, 9, R(3, p, 4.5)),
    path('M8 12L8 7.5A4 4 0 0 1 16 7.5L16 12'),
    path('M12 15.5L12 17.5'),
  ],
  keyhole: (p) => [
    round(12, 12, 9, p),
    path(
      'M10.6 11.7C9.8 11.2 9.3 10.3 9.3 9.4C9.3 7.9 10.5 6.7 12 6.7S14.7 7.9 14.7 9.4C14.7 10.3 14.2 11.2 13.4 11.7L14.5 16.5L9.5 16.5Z',
    ),
  ],
  'skeleton-key': (p) => [
    round(12, 6.5, 4, p),
    path('M12 10.5L12 21.5'),
    path('M9 13.5L15 13.5'),
    path('M12 16.5L16 16.5L16 19'),
    path('M12 21.5L16 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'shield-check': P(2, ['pop'], pop(1, [12, 12.25], 0.15)),
  'shield-lock': P(3, ['click'], press(2, [12, 11], 0.9)),
  'shield-alert': P(3, ['pulse'], pop([1, 2], [12, 12.25], 0.15)),
  'shield-bug': P(4, ['shake'], rattle([1, 2, 3], [12, 12], 0.8)),
  'padlock-shackle': withStates(P(3, ['click', 'open'], press(1, [12, 12], 0.9), on(1, ramp(2, { x: 0, y: -2 }))), [
    'open',
  ]),
  keyhole: P(2, ['turn'], swing(1, [12, 11.6], 10)),
  'skeleton-key': P(5, ['turn'], swing(ALL, [12, 6.5], 10)),
}
