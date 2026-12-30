// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'address-bar': 'controls',
  'volume-knob': 'controls',
  'command-key': 'controls',
  'shift-key': 'controls',
  'enter-key': 'controls',
  'escape-key': 'controls',
  'tab-key': 'controls',
  'option-key': 'controls',
  'caps-lock-key': 'controls',
}

export const recipes: Record<string, Recipe> = {
  'address-bar': (p) => [
    path('M2 20L2 7C2 5.3 3.3 4 5 4L19 4C20.7 4 22 5.3 22 7L22 20'),
    rect(4.5, 7.5, 15, 8.5, R(4.25, p, 4.25)),
    rect(7, 11.5, 3.5, 3, R(0.6, p, 1.5)),
    path('M7.75 11.5L7.75 10.8C7.75 9.5 9.75 9.5 9.75 10.8L9.75 11.5'),
    path('M12.5 12L16.5 12'),
  ],
  'volume-knob': (p) => [
    round(12, 11, 5, p),
    path('M12 9L12 6'),
    path('M6 17C2.7 13.7 2.7 8.3 6 5S14.7 1.7 18 5S21.3 13.7 18 17'),
    path('M4 20.5L7.5 20.5'),
    path('M16.5 20.5L20 20.5M18.25 18.75L18.25 22.25'),
  ],
  'command-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    path(
      'M14 8.5L14 15.5C14 16.5 14.8 17.3 15.8 17.3S17.5 16.5 17.5 15.5S16.8 13.8 15.8 13.8L8.2 13.8C7.2 13.8 6.5 14.5 6.5 15.5S7.2 17.3 8.2 17.3S10 16.5 10 15.5L10 8.5C10 7.5 9.2 6.7 8.2 6.7S6.5 7.5 6.5 8.5S7.2 10.2 8.2 10.2L15.8 10.2C16.8 10.2 17.5 9.5 17.5 8.5S16.8 6.7 15.8 6.7S14 7.5 14 8.5Z',
    ),
  ],
  'shift-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    poly(
      [
        [12, 6],
        [18, 12],
        [15, 12],
        [15, 17.5],
        [9, 17.5],
        [9, 12],
        [6, 12],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
  ],
  'enter-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    pline(
      [
        [16.5, 7],
        [16.5, 13],
        [7.71, 13],
      ],
      [0, 2, 0],
      p,
    ),
    pline(
      [
        [10.5, 10],
        [7.5, 13],
        [10.5, 16],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'escape-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    path('M12.5 7C15.5 7 17.5 9.4 17.5 12.2S15.3 17.4 12.3 17.4S7 15 7 12.5'),
    path('M12 12.5L7.15 7.65'),
    pline(
      [
        [7, 11],
        [7, 7.5],
        [10.5, 7.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'tab-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    path('M6.5 12L14.79 12'),
    pline(
      [
        [11.5, 8.5],
        [15, 12],
        [11.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M17.5 8L17.5 16'),
  ],
  'option-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    pline(
      [
        [6, 8],
        [9.5, 8],
        [14.5, 16],
        [18, 16],
      ],
      [0, 0.8, 0.8, 0],
      p,
    ),
    path('M14 8L18 8'),
  ],
  'caps-lock-key': (p) => [
    rect(2.5, 2.5, 19, 19, R(4, p, 9.5)),
    poly(
      [
        [12, 5.5],
        [17.5, 11],
        [15, 11],
        [15, 14],
        [9, 14],
        [9, 11],
        [6.5, 11],
      ],
      [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M9 17.5L15 17.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'address-bar': P(5, ['type'], press(4, [14.5, 12], 1)),
  'volume-knob': P(5, ['turn'], swing(1, [12, 11], 60)),
  'command-key': P(2, ['press'], press(ALL, [12, 12], 1)),
  'shift-key': P(2, ['press'], lift(1, [12, 11.92], 1)),
  'enter-key': P(3, ['enter'], lift([1, 2], [12.1, 11.5], 1)),
  'escape-key': P(4, ['escape'], lift([2, 3], [9.5, 10], 1)),
  'tab-key': P(4, ['tab'], lift([1, 2], [10.65, 12], 1)),
  'option-key': P(3, ['press'], press(ALL, [12, 12], 1)),
  'caps-lock-key': P(3, ['lock'], lift(1, [12, 9.92], 1)),
}
