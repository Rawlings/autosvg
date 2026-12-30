// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  retinoscope: 'medical',
  tonometer: 'medical',
  'intraocular-lens': 'medical',
  'eye-patch': 'medical',
  'eye-drops': 'medical',
  'contact-lens': 'medical',
  'contact-lens-case': 'medical',
}

export const recipes: Record<string, Recipe> = {
  retinoscope: (p) => [
    poly(
      [
        [11.5, 3],
        [20.5, 3],
        [19, 10],
        [13, 10],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(16, 6.5, 1, p),
    rect(14, 10, 4, 11.5, R(1.5, p, 2)),
    path('M4 3L8.5 5'),
    path('M4 9.5L8.5 8'),
  ],
  tonometer: (p) => [
    poly(
      [
        [9, 2.5],
        [15, 2.5],
        [13.5, 7],
        [10.5, 7],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M2.5 16C5 12 8.5 10.5 12 10.5S19 12 21.5 16C19 20 15.5 21.5 12 21.5S5 20 2.5 16Z'),
    round(12, 16, 2.5, p),
    path('M6.5 5.5L7.8 7.5'),
    path('M17.5 5.5L16.2 7.5'),
  ],
  'intraocular-lens': (p) => [
    round(12, 12, 5.5, p),
    path('M9 7.5C7 3.5 13 1.5 18 4'),
    path('M15 16.5C17 20.5 11 22.5 6 20'),
  ],
  'eye-patch': () => [path('M2.5 5L21.5 12'), path('M5.5 6.1L17 10.35C17.5 15.35 14.5 19.5 11 19.5S4.5 12.5 5.5 6.1Z')],
  'eye-drops': (p) => [
    rect(9, 2.5, 6, 2, R(0.8, p, 1)),
    path('M8.5 4.5L15.5 4.5L15.5 6.5L13.5 8.5L10.5 8.5L8.5 6.5Z'),
    path('M12 10.5C12.6 11.3 13 11.9 13 12.4C13 13 12.6 13.4 12 13.4S11 13 11 12.4C11 11.9 11.4 11.3 12 10.5Z'),
    path('M3 18.8C5.5 16.2 8.5 15.5 12 15.5S18.5 16.2 21 18.8C18.5 20.8 15.5 21.5 12 21.5S5.5 20.8 3 18.8Z'),
    round(12, 18.5, 1, p),
  ],
  'contact-lens': () => [
    path('M4 6C4 11 7.5 14 12 14S20 11 20 6'),
    path('M4 6C4 4.4 7.6 3 12 3S20 4.4 20 6S16.4 9 12 9S4 7.6 4 6Z'),
    path('M8.5 21.5L8.5 17.5C8.5 12.9 15.5 12.9 15.5 17.5L15.5 21.5'),
  ],
  'contact-lens-case': (p) => [
    round(7, 12, 4.5, p),
    round(17, 12, 4.5, p),
    path('M11.5 12L12.5 12'),
    pline(
      [
        [6, 10.5],
        [6, 13.5],
        [8, 13.5],
      ],
      [0, 0.3, 0],
      p,
    ),
    path('M16 13.5L16 10.5L17.2 10.5C18.5 10.5 18.5 12.1 17.2 12.1L16 12.1M17.2 12.1L18 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  retinoscope: P(5, ['lift'], flicker([3, 4], [8.5, 6.25])),
  tonometer: P(5, ['press'], press(0, [12, 2.5], 1)),
  'intraocular-lens': P(3, ['swing'], swing(ALL, [12, 12], 15)),
  'eye-patch': P(2, ['swing'], swing(ALL, [12, 5], 6)),
  'eye-drops': P(5, ['lift'], lift(2, [12, 11.95], 1.5)),
  'contact-lens': P(3, ['lift'], lift([0, 1], [12, 8.5], 1)),
  'contact-lens-case': P(5, ['pop'], pop([0, 3], [7, 12], 0.1)),
}
