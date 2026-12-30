// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, on, P, type PoseSpec, pop, press, pulse, stagger, swing, wave } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'cloud-server': 'connectivity',
  'vpn-tunnel': 'connectivity',
  'proxy-server': 'connectivity',
  'dns-globe': 'connectivity',
  'ip-address-tag': 'connectivity',
  'ping-signal': 'connectivity',
  'bandwidth-gauge': 'connectivity',
  'packet-envelope': 'connectivity',
  'star-topology': 'connectivity',
  'ring-topology': 'connectivity',
}

export const recipes: Record<string, Recipe> = {
  'cloud-server': (p) => [
    path(
      'M7 11.5C5 11.5 3.5 10 3.5 8S5.5 4.5 7.5 4.7C8.3 3.3 10 2.5 12 2.5C14.7 2.5 16.8 4.3 17 6.8C19 6.8 20.5 7.8 20.5 9.2S19 11.5 17 11.5Z',
    ),
    path('M12 11.5L12 15'),
    rect(4, 15, 16, 6, R(2, p, 3)),
    dot(7.5, 18),
    path('M11 18L16.5 18'),
  ],
  'vpn-tunnel': (p) => [
    path('M3 20.5L3 11.5A9 9 0 0 1 21 11.5L21 20.5'),
    path('M3 20.5L21 20.5'),
    rect(8.5, 13, 7, 5, R(1.5, p, 2.5)),
    path('M10 13L10 11.5A2 2 0 0 1 14 11.5L14 13'),
  ],
  'proxy-server': (p) => [
    rect(8.5, 3.5, 7, 17, R(2, p, 3.5)),
    path('M8.5 9L15.5 9'),
    path('M8.5 15L15.5 15'),
    path('M2.5 12L8.5 12'),
    path('M15.5 12L21.5 12L19 9.5M21.5 12L19 14.5'),
  ],
  'dns-globe': (p) => [
    round(12, 8.5, 6, p),
    path('M12 2.5C8.5 5.5 8.5 11.5 12 14.5C15.5 11.5 15.5 5.5 12 2.5Z'),
    path('M6 8.5L18 8.5'),
    path('M12 14.5L12 18.5M5 18.5L5 16.5L19 16.5L19 18.5'),
    rect(3.5, 18.5, 3, 3, R(0.75, p, 1.5)),
    rect(10.5, 18.5, 3, 3, R(0.75, p, 1.5)),
    rect(17.5, 18.5, 3, 3, R(0.75, p, 1.5)),
  ],
  'ip-address-tag': (p) => [
    poly(
      [
        [2.5, 12],
        [8, 6],
        [21.5, 6],
        [21.5, 18],
        [8, 18],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    dot(7.5, 12),
    dot(11.5, 14.5),
    dot(15, 14.5),
    dot(18.5, 14.5),
    path('M11.5 10.5L18.5 10.5'),
  ],
  'ping-signal': (p) => [
    round(12, 12, 2, p),
    path('M8.5 15.5A5 5 0 0 1 8.5 8.5M15.5 15.5A5 5 0 0 0 15.5 8.5'),
    path('M5.5 18.5A9.2 9.2 0 0 1 5.5 5.5'),
    path('M18.5 18.5A9.2 9.2 0 0 0 18.5 5.5'),
  ],
  'bandwidth-gauge': (p) => [
    path('M3 13A9 9 0 0 1 21 13'),
    path('M11.29 12.29L16 8.5'),
    round(12, 13, 1, p),
    path('M8 20.5L8 16L6 18M8 16L10 18'),
    path('M16 16L16 20.5L14 18.5M16 20.5L18 18.5'),
  ],
  'packet-envelope': (p) => [
    rect(7, 6, 14.5, 12, R(2, p, 6)),
    path('M7.34 6.89L14.25 12.5L21.16 6.89'),
    path('M2.5 9L5 9'),
    path('M2.5 12L5 12'),
    path('M2.5 15L5 15'),
  ],
  'star-topology': (p) => [
    round(12, 12.5, 2.5, p),
    path(
      'M10 4.5C10 3.4 10.9 2.5 12 2.5C13.1 2.5 14 3.4 14 4.5C14 5.6 13.1 6.5 12 6.5C10.9 6.5 10 5.6 10 4.5ZM17.6 10C17.6 8.9 18.5 8 19.6 8C20.7 8 21.6 8.9 21.6 10C21.6 11.1 20.7 12 19.6 12C18.5 12 17.6 11.1 17.6 10ZM14.7 19C14.7 17.9 15.6 17 16.7 17C17.8 17 18.7 17.9 18.7 19C18.7 20.1 17.8 21 16.7 21C15.6 21 14.7 20.1 14.7 19ZM5.3 19C5.3 17.9 6.2 17 7.3 17C8.4 17 9.3 17.9 9.3 19C9.3 20.1 8.4 21 7.3 21C6.2 21 5.3 20.1 5.3 19ZM2.4 10C2.4 8.9 3.3 8 4.4 8C5.5 8 6.4 8.9 6.4 10C6.4 11.1 5.5 12 4.4 12C3.3 12 2.4 11.1 2.4 10Z',
    ),
    path('M12 10L12 6.5M14.4 11.7L17.7 10.65M13.5 14.5L15.5 17.35M10.5 14.5L8.5 17.35M9.6 11.7L6.3 10.65'),
  ],
  'ring-topology': () => [
    path(
      'M10 4.5C10 3.4 10.9 2.5 12 2.5C13.1 2.5 14 3.4 14 4.5C14 5.6 13.1 6.5 12 6.5C10.9 6.5 10 5.6 10 4.5ZM17.6 10C17.6 8.9 18.5 8 19.6 8C20.7 8 21.6 8.9 21.6 10C21.6 11.1 20.7 12 19.6 12C18.5 12 17.6 11.1 17.6 10ZM14.7 19C14.7 17.9 15.6 17 16.7 17C17.8 17 18.7 17.9 18.7 19C18.7 20.1 17.8 21 16.7 21C15.6 21 14.7 20.1 14.7 19ZM5.3 19C5.3 17.9 6.2 17 7.3 17C8.4 17 9.3 17.9 9.3 19C9.3 20.1 8.4 21 7.3 21C6.2 21 5.3 20.1 5.3 19ZM2.4 10C2.4 8.9 3.3 8 4.4 8C5.5 8 6.4 8.9 6.4 10C6.4 11.1 5.5 12 4.4 12C3.3 12 2.4 11.1 2.4 10Z',
    ),
    path('M13.6 5.7L18 8.85M19 11.9L17.35 17.05M14.7 19L9.3 19M6.65 17.05L5 11.9M6 8.85L10.4 5.7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'cloud-server': P(5, ['sync'], lift(0, [12, 7], 1), on(3, [7.5, 18], pulse(1, { t: 0.4, w: 0.6, s: 0.5 }))),
  'vpn-tunnel': P(4, ['secure'], press(3, [12, 11.25], 1), on(2, [12, 15.5], pulse(1, { t: 0.4, w: 0.6, s: 0.1 }))),
  'proxy-server': P(
    5,
    ['relay'],
    on([3, 4], [12, 12], pulse(1, { t: 0, w: 0.6, x: 0.6 })),
    press([0, 1, 2], [12, 12], 0.6),
  ),
  'dns-globe': P(
    7,
    ['resolve'],
    on(1, [12, 8.5], wave(1, { n: 1, x: 1.2 })),
    on([4, 5, 6], [12, 20], pulse(1, { t: 0.3, w: 0.7, y: 0.5 })),
  ),
  'ip-address-tag': P(6, ['tag'], swing(ALL, [3.22, 12], 4)),
  'ping-signal': P(4, ['ping'], pop(0, [12, 12], 0.3), flicker([1, 2, 3], [12, 12])),
  'bandwidth-gauge': P(
    5,
    ['measure'],
    swing(1, [12, 13], -40),
    on([3, 4], [12, 18.25], pulse(1, { t: 0.3, w: 0.7, y: 0.5 })),
  ),
  'packet-envelope': P(
    5,
    ['send'],
    on([0, 1], [14.25, 12], pulse(1, { t: 0, w: 0.7, x: 0.8 })),
    ...stagger([2, 3, 4], { x: -1, y: 0 }),
  ),
  'star-topology': P(3, ['broadcast'], pop(0, [12, 12.5], 0.2), pop(1, [12, 11.75], 0.06)),
  'ring-topology': P(
    2,
    ['circulate'],
    on(ALL, [12, 11.75], wave(1, { n: 1, r: 12 })),
    on(1, [12, 12.35], pulse(1, { t: 0.4, w: 0.6, s: 0.06 })),
  ),
}
