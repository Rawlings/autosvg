// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { flicker, on, P, type PoseSpec, pop, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'wifi-router': 'connectivity',
  'mesh-node': 'connectivity',
  'network-switch': 'connectivity',
  'patch-panel': 'connectivity',
  modem: 'connectivity',
  'access-point': 'connectivity',
  'firewall-appliance': 'connectivity',
  'load-balancer': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'wifi-router': (p) => [
    rect(3, 14, 18, 6.5, R(2.5, p, 3.25)),
    path('M6 14L6 8.5M18 14L18 8.5'),
    path('M9.5 9Q12 7 14.5 9'),
    path('M9 5Q12 2.5 15 5'),
    dot(7, 17.5),
    dot(10.5, 17.5),
  ],
  'mesh-node': (p) => [
    rect(8.5, 8, 7, 13, R(3.5, p, 3.5)),
    path('M10.5 12.5L13.5 12.5'),
    path('M5.5 15A7 7 0 0 1 5.5 7M18.5 15A7 7 0 0 0 18.5 7'),
    path('M9.5 4.5Q12 2 14.5 4.5'),
  ],
  'network-switch': (p) => [
    rect(2.5, 11, 19, 9.5, R(2.5, p, 4.75)),
    rect(5.5, 14.5, 3, 3, R(0.5, p, 1.5)),
    rect(10.5, 14.5, 3, 3, R(0.5, p, 1.5)),
    rect(15.5, 14.5, 3, 3, R(0.5, p, 1.5)),
    path('M6 4.5L18 4.5L15.5 2.5'),
    path('M18 8L6 8L8.5 11'),
  ],
  'patch-panel': (p) => [
    rect(2.5, 3.5, 19, 8, R(2, p, 4)),
    rect(5.5, 6, 3, 3, R(0.5, p, 1.5)),
    rect(10.5, 6, 3, 3, R(0.5, p, 1.5)),
    rect(15.5, 6, 3, 3, R(0.5, p, 1.5)),
    path('M7 9C7 17 17 14 17 21.5'),
    path('M12 9C12 14 6 15 6 21.5'),
  ],
  modem: (p) => [
    rect(7.5, 2.5, 9, 16.5, R(2.5, p, 4.5)),
    dot(12, 6.5),
    dot(12, 10),
    dot(12, 13.5),
    path('M12 19L12 21.5'),
    path('M6 21.5L18 21.5'),
  ],
  'access-point': () => [
    path('M3 4.5L21 4.5'),
    path('M6 4.5C6 9 8.5 10 12 10S18 9 18 4.5'),
    dot(12, 7),
    path('M9 13.5Q12 16 15 13.5'),
    path('M6.5 17Q12 22 17.5 17'),
  ],
  'firewall-appliance': (p) => [
    path('M12 2.5L18 4.5L18 7.5C18 10.5 15.5 13 12 13S6 10.5 6 7.5L6 4.5Z'),
    rect(3, 15.5, 18, 5.5, R(2, p, 2.75)),
    dot(6.5, 18.5),
    dot(9.5, 18.5),
    path('M13 18.25L17.5 18.25'),
  ],
  'load-balancer': (p) => [
    round(5.5, 12, 3, p),
    path('M8.5 12L21 12'),
    pline(
      [
        [7.8, 10],
        [13, 5],
        [21, 5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [7.8, 14],
        [13, 19],
        [21, 19],
      ],
      [0, 1, 0],
      p,
    ),
    path('M19 3l2 2-2 2M19 10l2 2-2 2M19 17l2 2-2 2'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'wifi-router': P(6, ['transmit'], flicker([2, 3], [12, 6.38])),
  'mesh-node': P(4, ['relay'], flicker([2, 3], [12, 9.13])),
  'network-switch': P(
    6,
    ['switch'],
    on(4, [12, 3.5], pulse(1, { t: 0, w: 0.6, x: 1 })),
    on(5, [12, 9.5], pulse(1, { t: 0.4, w: 0.6, x: -1 })),
  ),
  'patch-panel': P(6, ['patch'], swing([4, 5], [11.5, 9], 4)),
  modem: P(6, ['sync'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
  'access-point': P(5, ['transmit'], flicker([3, 4], [12, 16.5])),
  'firewall-appliance': P(5, ['guard'], pop(0, [12, 7.75], 0.12)),
  'load-balancer': P(5, ['balance'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
}
