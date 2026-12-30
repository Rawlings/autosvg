// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import {
  ALL,
  flicker,
  lift,
  on,
  P,
  type PoseSpec,
  pop,
  press,
  ramp,
  rattle,
  swing,
  withStates,
} from '../../poses/dsl.ts'
import { path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'landing-gear': 'transport',
  'airplane-window': 'transport',
  'airplane-seat': 'transport',
  'tray-table': 'transport',
  'overhead-bin': 'transport',
  'seatbelt-sign': 'transport',
  'galley-cart': 'transport',
  'life-raft': 'transport',
  'evacuation-slide': 'transport',
}

export const recipes: Record<string, Recipe> = {
  'landing-gear': (p) => [
    path('M3 3L21 3'),
    rect(3.5, 13, 5, 8.5, R(2, p, 2.5)),
    rect(15.5, 13, 5, 8.5, R(2, p, 2.5)),
    path('M12 3L12 17'),
    path('M8.5 17L15.5 17'),
    path('M12 11L6 3'),
  ],
  'airplane-window': (p) => [rect(5, 2.5, 14, 19, R(7, p, 7)), rect(8, 5.5, 8, 13, R(4, p, 4)), path('M8 10L16 10')],
  'airplane-seat': (p) => [
    rect(7, 2.5, 10, 14, R(4, p, 5)),
    path('M9.5 6.5L14.5 6.5'),
    rect(2.5, 11, 4.5, 7, R(1.5, p, 2.25)),
    rect(17, 11, 4.5, 7, R(1.5, p, 2.25)),
    rect(7, 16.5, 10, 3, R(0.5, p, 1.5)),
    path('M9 19.5L9 21.5'),
    path('M15 19.5L15 21.5'),
  ],
  'tray-table': (p) => [
    rect(3, 2.5, 4, 19, R(2, p, 2)),
    path('M7 13L21 13'),
    path('M7 19L15 13'),
    rect(12.5, 7.5, 5, 5.5, R(1, p, 2.5)),
  ],
  'overhead-bin': (p) => [
    path('M2.5 3H14C18 3 21.5 7 21.5 11V14H2.5z'),
    rect(6, 9.5, 9, 4.5, R(1, p, 2.25)),
    path('M8.5 9.5V6.5H12.5V9.5'),
    path('M21.5 14L17.5 21'),
  ],
  'seatbelt-sign': (p) => [
    rect(2.5, 2.5, 19, 19, R(3, p, 9.5)),
    round(9.5, 7, 2, p),
    path('M9 10.5L10 16H15L16.5 18.5'),
    path('M7 10L7.5 17C7.6 18 8 18.5 9 18.5H12'),
    path('M9.47 13.1L17 11'),
  ],
  'galley-cart': (p) => [
    rect(6, 3, 12, 15.5, R(1.5, p, 6)),
    path('M6 8L18 8'),
    path('M6 13L18 13'),
    path('M10 5.5L14 5.5'),
    path('M10 10.5L14 10.5'),
    round(8, 20, 1.5, p),
    round(16, 20, 1.5, p),
  ],
  'life-raft': (p) => [
    rect(2.5, 11.5, 19, 4.5, R(2.25, p, 2.25)),
    path('M4.5 11.5C4.5 0.5 19.5 0.5 19.5 11.5'),
    path('M9 11.5L9 9.5C9 5.5 15 5.5 15 9.5L15 11.5'),
    path('M2.5 19.5Q4.9 17.9 7.25 19.5T12 19.5T16.75 19.5T21.5 19.5'),
  ],
  'evacuation-slide': (p) => [
    path('M2.5 2.5L12 2.5'),
    rect(4, 5.5, 6, 9, R(2, p, 3)),
    path('M2.5 14.5L10 14.5'),
    path('M10 14.5L17 18C18 18.5 19 18.7 21.5 18.7'),
    path('M4 14.5L13 20.5C14 21.2 15 21.5 16.5 21.5H21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'landing-gear': P(6, ['lift'], lift([1, 2, 3, 4], [12, 3], -1)),
  'airplane-window': withStates(P(3, ['lift', 'open'], lift(2, [12, 10], 1.5), on(2, ramp(2, { x: 0, y: -3 }))), [
    'open',
  ]),
  'airplane-seat': P(7, ['press'], press([0, 1], [12, 16.5], 0.8)),
  'tray-table': P(4, ['rattle'], rattle(3, [15, 10.25], 0.8)),
  'overhead-bin': withStates(
    P(4, ['swing', 'closed'], swing(3, [21.5, 14], 12), on(3, [21.5, 14], ramp(2, { r: 40 }))),
    ['closed'],
  ),
  'seatbelt-sign': P(5, ['pop'], pop(ALL, [12, 12], 0.06)),
  'galley-cart': P(7, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'life-raft': P(4, ['lift'], lift([0, 1, 2], [12, 16], 1)),
  'evacuation-slide': P(5, ['flicker'], flicker(1, [7, 10])),
}
