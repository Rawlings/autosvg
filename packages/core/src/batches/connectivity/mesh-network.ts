// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, rattle, stagger } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mesh-network': 'connectivity',
  'bus-topology': 'connectivity',
  'peer-nodes': 'connectivity',
  'hotspot-phone': 'connectivity',
  'signal-bars': 'connectivity',
  'no-signal': 'connectivity',
  'wifi-password': 'connectivity',
  'nfc-tap': 'connectivity',
  'infrared-beam': 'connectivity',
  'satellite-uplink': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'mesh-network': (p) => [
    round(5.5, 5.5, 2.5, p),
    round(18.5, 5.5, 2.5, p),
    round(18.5, 18.5, 2.5, p),
    round(5.5, 18.5, 2.5, p),
    path('M8 5.5h8M18.5 8v8M16 18.5H8M5.5 16V8'),
    path('M7.3 7.3l9.4 9.4M16.7 7.3l-9.4 9.4'),
  ],
  'bus-topology': (p) => [
    path('M2.5 12L21.5 12'),
    rect(3, 3, 6, 5, R(1.5, p, 2.5)),
    rect(15, 3, 6, 5, R(1.5, p, 2.5)),
    rect(9, 16, 6, 5, R(1.5, p, 2.5)),
    path('M6 8v4M18 8v4M12 12v4'),
  ],
  'peer-nodes': (p) => [
    round(12, 6, 3, p),
    round(6, 17.5, 3, p),
    round(18, 17.5, 3, p),
    path('M10.6 8.7L7.4 14.8'),
    path('M13.4 8.7L16.6 14.8'),
    path('M9 17.5L15 17.5'),
  ],
  'hotspot-phone': (p) => [
    rect(7, 10.5, 10, 11, R(2, p, 5)),
    path('M10.5 18.5L13.5 18.5'),
    path('M9 7.8a4.5 4.5 0 0 1 6 0'),
    path('M6 5a9 9 0 0 1 12 0'),
  ],
  'signal-bars': () => [
    path('M4.5 20L4.5 16.5'),
    path('M9.5 20L9.5 12.5'),
    path('M14.5 20L14.5 8.5'),
    path('M19.5 20L19.5 4'),
  ],
  'no-signal': () => [
    path('M4 20L4 17'),
    path('M9.3 20L9.3 13.5'),
    path('M14.7 20L14.7 9'),
    path('M20 20L20 4'),
    path('M3.5 4.5l5 5M8.5 4.5l-5 5'),
  ],
  'wifi-password': (p) => [
    path('M4.5 6.5A11 11 0 0 1 19.5 6.5'),
    path('M8 10A6 6 0 0 1 16 10'),
    rect(3.5, 13, 17, 7.5, R(2.5, p, 3.75)),
    dot(8, 17),
    dot(12, 17),
    dot(16, 17),
  ],
  'nfc-tap': (p) => [
    rect(3, 4.5, 18, 15, R(3, p, 7.5)),
    path('M7.5 10q1.5 2 0 4'),
    path('M11 8.5q2.8 3.5 0 7'),
    path('M14.5 7q4 5 0 10'),
  ],
  'infrared-beam': () => [
    path('M3 6.5h2c2.8 0 5 2.5 5 5.5s-2.2 5.5-5 5.5H3z'),
    path('M13 7.5q2-2 4 0t4 0'),
    path('M13 12q2-2 4 0t4 0'),
    path('M13 16.5q2-2 4 0t4 0'),
  ],
  'satellite-uplink': (p) => [
    rect(9.5, 4, 5, 6, R(1.5, p, 2.5)),
    rect(2.5, 3.5, 4.5, 7, R(1, p, 2.25)),
    rect(17, 3.5, 4.5, 7, R(1, p, 2.25)),
    path('M7 7h2.5M14.5 7H17M2.5 7H7M17 7h4.5'),
    path('M12 21L12 13.91'),
    pline(
      [
        [8.5, 17],
        [12, 13.5],
        [15.5, 17],
      ],
      [0, 1, 0],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mesh-network': P(6, ['pulse'], pop([0, 1, 2, 3], [12, 12], 0.1)),
  'bus-topology': P(5, ['pulse'], pop([1, 2, 3], [12, 12], 0.1)),
  'peer-nodes': P(6, ['pulse'], pop([0, 1, 2], [12, 11.75], 0.12)),
  'hotspot-phone': P(4, ['pulse'], pop([2, 3], [12, 7.8], 0.12)),
  'signal-bars': P(4, ['rise'], lift(3, [19.5, 20], 1)),
  'no-signal': P(5, ['shake'], rattle(4, [6, 7], 1)),
  'wifi-password': P(6, ['type'], ...stagger([3, 4, 5], { x: 0, y: -1 })),
  'nfc-tap': P(4, ['pulse'], pop([1, 2, 3], [7.5, 12], 0.12)),
  'infrared-beam': P(4, ['beam'], ...stagger([1, 2, 3], { x: 1, y: 0 })),
  'satellite-uplink': P(6, ['lift'], lift([4, 5], [12, 17.45], 1.5)),
}
