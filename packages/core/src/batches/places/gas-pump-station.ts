// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'gas-pump-station': 'places',
  'charging-bay': 'places',
  'campsite-marker': 'places',
  'picnic-area': 'places',
  'info-kiosk': 'places',
  'atm-kiosk': 'places',
  'restroom-figures': 'places',
  'baggage-claim-sign': 'places',
  'gate-sign': 'places',
  'platform-sign': 'places',
}

export const recipes: Record<string, Recipe> = {
  'gas-pump-station': (p) => [
    rect(3, 3, 18, 4, R(1.5, p, 2)),
    path('M5.5 7L5.5 21'),
    rect(9.5, 10.5, 6, 10.5, R(1.5, p, 3)),
    path('M9.5 14.5L15.5 14.5'),
    path('M15.5 13C17.5 13 18.5 13.5 18.5 15.5L18.5 17C18.5 18.8 21 18.8 21 17L21 11'),
    path('M3 21L18 21'),
  ],
  'charging-bay': (p) => [
    pline(
      [
        [3.5, 21],
        [3.5, 3.5],
        [20.5, 3.5],
        [20.5, 21],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M13.5 7L8.5 13.5L12 13.5L10.5 19L15.5 12L12 12Z'),
  ],
  'campsite-marker': (p) => [
    path('M12 21.5C7.5 17.5 4 14 4 10C4 5.8 7.6 3 12 3S20 5.8 20 10C20 14 16.5 17.5 12 21.5Z'),
    poly(
      [
        [12, 6],
        [17, 13.5],
        [7, 13.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M10 13.5L12 10.5L14 13.5'),
  ],
  'picnic-area': () => [path('M4 6L20 6'), path('M2.5 12.5L21.5 12.5'), path('M8.5 6L5 18.5'), path('M15.5 6L19 18.5')],
  'info-kiosk': (p) => [
    rect(6, 3, 12, 13, R(2, p, 6)),
    dot(12, 6.5),
    path('M10.5 9.5L12 9.5L12 13M10.5 13L13.5 13'),
    path('M12 16L12 21'),
    path('M8 21L16 21'),
  ],
  'atm-kiosk': (p) => [
    rect(4.5, 3, 15, 18, R(2.5, p, 7.5)),
    rect(7.5, 6, 9, 6, R(1, p, 3)),
    path('M7.5 15.5L16.5 15.5'),
    rect(9.5, 15.5, 5, 3, R(0.5, p, 1.5)),
  ],
  'restroom-figures': (p) => [
    round(6.5, 5, 2, p),
    path('M3.5 14.5L3.5 11C3.5 9.5 4.5 8.5 6.5 8.5S9.5 9.5 9.5 11L9.5 14.5L8 14.5L8 21L5 21L5 14.5Z'),
    round(17.5, 5, 2, p),
    poly(
      [
        [15.8, 8.8],
        [19.2, 8.8],
        [21.3, 15.5],
        [19, 15.5],
        [19, 21],
        [16, 21],
        [16, 15.5],
        [13.7, 15.5],
      ],
      [0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7],
      p,
    ),
    path('M12 3L12 21'),
  ],
  'baggage-claim-sign': (p) => [
    rect(7, 7, 10, 9, R(2, p, 4.5)),
    path('M9.5 7L9.5 4.5A1 1 0 0 1 10.5 3.5L13.5 3.5A1 1 0 0 1 14.5 4.5L14.5 7'),
    path('M10 10L10 13'),
    path('M14 10L14 13'),
    rect(3, 16, 18, 5, R(2.5, p, 2.5)),
  ],
  'gate-sign': (p) => [
    path('M7 4L7 8'),
    path('M17 4L17 8'),
    rect(2.5, 8, 19, 12, R(2, p, 6)),
    path('M10.5 12C10 11.3 9.3 11 8.5 11C7 11 6 12.3 6 14S7 17 8.5 17S10.8 16 10.8 14.5L9 14.5'),
    path('M13.5 14L18 14M15.5 11.5L18 14L15.5 16.5'),
  ],
  'platform-sign': (p) => [
    rect(5, 3, 14, 10, R(2, p, 5)),
    path('M10.5 7L12.5 5.5L12.5 10.5'),
    path('M12 13L12 20'),
    path('M3 20L21 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'gas-pump-station': P(6, ['fuel'], press([2, 3], [12.5, 21], 0.8)),
  'charging-bay': P(2, ['charge'], pop(1, [12, 13], 0.15)),
  'campsite-marker': P(3, ['drop'], lift(ALL, [12, 21.5], 1)),
  'picnic-area': P(4, ['settle'], press(ALL, [12, 18.5], 1)),
  'info-kiosk': P(5, ['point'], press(1, [12, 6.5], 0.8)),
  'atm-kiosk': P(4, ['dispense'], lift(3, [12, 15.5], -1)),
  'restroom-figures': P(5, ['bounce'], lift([0, 1], [6.5, 21], 0.9), lift([2, 3], [17.5, 21], 0.9)),
  'baggage-claim-sign': P(5, ['convey'], lift([0, 1, 2, 3], [12, 9.75], 1)),
  'gate-sign': P(5, ['sway'], swing(ALL, [12, 4], 5)),
  'platform-sign': P(4, ['sway'], press(1, [11.5, 8], 0.8)),
}
