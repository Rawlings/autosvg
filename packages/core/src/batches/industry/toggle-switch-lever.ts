// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, on, P, type PoseSpec, pop, press, ramp, rattle, swing, withStates } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'toggle-switch-lever': 'industry',
  'push-button': 'industry',
  'rotary-switch': 'industry',
  'isolator-switch': 'industry',
  'limit-switch': 'industry',
  'plug-adapter': 'industry',
  'power-strip': 'industry',
  'wall-charger': 'industry',
  'industrial-plug': 'industry',
  'cee-socket': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'toggle-switch-lever': (p) => [
    rect(4, 12, 16, 9, R(2.5, p, 4.5)),
    path('M12 12L16 4'),
    round(17.5, 4, 1.5, p),
    dot(8, 16.5),
    dot(16, 16.5),
  ],
  'push-button': (p) => [round(12, 12, 9, p), round(12, 12, 5, p)],
  'rotary-switch': (p) => [
    round(12, 13.5, 7.5, p),
    rect(10.5, 8, 3, 11, R(1.5, p, 1.5)),
    dot(3.5, 6),
    dot(12, 3),
    dot(20.5, 6),
  ],
  'isolator-switch': (p) => [
    rect(4, 3, 16, 18, R(2.5, p, 8)),
    round(12, 12, 5, p),
    rect(10.5, 5, 3, 14, R(1.5, p, 1.5)),
  ],
  'limit-switch': (p) => [
    rect(3.5, 12, 13, 9.5, R(2, p, 4.75)),
    path('M12.5 12L16.23 7.27'),
    round(18, 5.5, 2.5, p),
    path('M16.5 16.5L21 16.5'),
    path('M6.5 16.5L9.5 16.5'),
  ],
  'plug-adapter': (p) => [
    rect(5, 7.5, 14, 11, R(3, p, 5.5)),
    path('M9 7.5L9 3'),
    path('M15 7.5L15 3'),
    path('M9 18.5L9 21.5'),
    path('M15 18.5L15 21.5'),
    path('M12 18.5L12 21.5'),
  ],
  'power-strip': (p) => [
    rect(2.5, 6, 19, 8, R(3, p, 4)),
    round(8, 10, 1.5, p),
    round(13, 10, 1.5, p),
    path('M17.5 8.5L17.5 11.5'),
    path('M4.55 13.85C4.5 17 6 18.5 9 18.5L11 18.5'),
  ],
  'wall-charger': (p) => [
    rect(5, 9, 14, 12, R(3, p, 6)),
    path('M9 9L9 3.5'),
    path('M15 9L15 3.5'),
    path('M13 11.5L10.5 15L13.5 15L11 18.5'),
  ],
  'industrial-plug': (p) => [
    path('M7 10L17 10L17 14.5C17 16 15.5 17 14.5 17L9.5 17C8.5 17 7 16 7 14.5Z'),
    rect(5.5, 7, 13, 3, R(1, p, 1.5)),
    path('M9 7L9 3'),
    path('M15 7L15 3'),
    path('M12 17L12 21.5'),
  ],
  'cee-socket': (p) => [
    round(12, 13, 8.5, p),
    round(12, 8.5, 1.5, p),
    round(8, 14.5, 1.5, p),
    round(16, 14.5, 1.5, p),
    path('M8 2.5L16 2.5'),
    path('M12 2.5L12 4.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'toggle-switch-lever': withStates(
    P(5, ['press', 'off'], swing([1, 2], [12, 12], -20), on([1, 2], [12, 12], ramp(2, { r: -60 }))),
    ['off'],
  ),
  'push-button': P(2, ['press'], pop(1, [12, 12], -0.15)),
  'rotary-switch': P(5, ['turn'], swing(1, [12, 13.5], 45)),
  'isolator-switch': withStates(
    P(3, ['turn', 'off'], swing([1, 2], [12, 12], 25), on(2, [12, 12], ramp(2, { r: 90 }))),
    ['off'],
  ),
  'limit-switch': P(5, ['press'], swing([1, 2], [12.5, 12], 20)),
  'plug-adapter': P(6, ['press'], press(ALL, [12, 21.5], 1)),
  'power-strip': P(5, ['rattle'], rattle(ALL, [12, 12.25], 0.8)),
  'wall-charger': P(4, ['flicker'], flicker(3, [12, 15])),
  'industrial-plug': P(5, ['press'], press(ALL, [12, 21.5], 1)),
  'cee-socket': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
