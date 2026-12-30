// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ct-scanner': 'medical',
  'linear-accelerator': 'medical',
  'x-ray-tube': 'medical',
  'lead-apron': 'medical',
  'dosimeter-badge': 'medical',
  'radiation-trefoil': 'medical',
  'infusion-pump': 'medical',
  'chemo-port': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'ct-scanner': (p) => [
    rect(2.5, 2.5, 15, 17, R(6, p, 7.5)),
    round(10, 10.5, 4, p),
    path('M10 14.5L21.5 14.5'),
    path('M17.5 14.5L17.5 21.5'),
    path('M5 21.5L15 21.5'),
  ],
  'linear-accelerator': (p) => [
    path('M21.5 21.5L21.5 7C21.5 4.5 19.5 2.5 17 2.5L9 2.5C8 2.5 7.5 3 7.5 4L7.5 7L13.5 7C15 7 16 8 16 9.5L16 21.5'),
    rect(6.5, 7, 6, 3.5, R(1, p, 1.75)),
    path('M2.5 15.5L13 15.5'),
    path('M6 15.5L6 21.5'),
    path('M9.5 10.5L9.5 13'),
  ],
  'x-ray-tube': (p) => [
    rect(2.5, 4, 19, 10.5, R(5, p, 5.25)),
    path('M5.5 9.5L8.5 9.5M8.5 7.5L8.5 11.5'),
    path('M18.5 9.5L14.5 9.5M16 6.5L13 12.5Z'),
    path('M12 17L12 20.5'),
    path('M7.5 16.5L5 20'),
    path('M16.5 16.5L19 20'),
  ],
  'lead-apron': () => [
    path(
      'M8 2.5L9.5 2.5C9.5 6.5 14.5 6.5 14.5 2.5L16 2.5L17.5 7.5L20 9.5L20 20.5C20 21.2 19.7 21.5 19 21.5L5 21.5C4.3 21.5 4 21.2 4 20.5L4 9.5L6.5 7.5Z',
    ),
    path('M4 13L20 13'),
  ],
  'dosimeter-badge': (p) => [
    rect(5, 6.5, 14, 15, R(2.5, p, 7)),
    path('M10 6.5L10 3.5L14 3.5L14 6.5'),
    round(12, 12.5, 2.5, p),
    path('M8.5 18L15.5 18'),
  ],
  'radiation-trefoil': (p) => [
    path('M7.25 4.27C10.19 2.58 13.81 2.58 16.75 4.27L13.75 9.47C12.67 8.85 11.33 8.85 10.25 9.47Z'),
    path('M21.5 12.5C21.5 15.89 19.69 19.03 16.75 20.73L13.75 15.53C14.83 14.91 15.5 13.75 15.5 12.5Z'),
    path('M2.5 12.5C2.5 15.89 4.31 19.03 7.25 20.73L10.25 15.53C9.17 14.91 8.5 13.75 8.5 12.5Z'),
    round(12, 12.5, 1, p),
  ],
  'infusion-pump': (p) => [
    rect(4, 5.5, 16, 13, R(2.5, p, 6.5)),
    rect(7, 8.5, 6.5, 4, R(1, p, 2)),
    dot(17, 9),
    dot(17, 12.5),
    path('M7 15.5L17 15.5'),
    path('M10 5.5L10 2.5M10 18.5L10 21.5'),
  ],
  'chemo-port': (p) => [
    path('M9 3.5C10 3 11 3 12 3.5C15 5.5 18.5 10.5 18.5 13.5S15.5 17.5 10.5 17.5S2.5 16.5 2.5 13.5S6 5.5 9 3.5Z'),
    round(10.5, 11.5, 3, p),
    path('M17.14 16.19C18 18.5 19.5 17.5 20 19S20 21.5 21.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ct-scanner': P(5, ['lift'], lift(2, [15.75, 14.5], 1)),
  'linear-accelerator': P(5, ['swing'], swing([1, 4], [9.5, 7], 12)),
  'x-ray-tube': P(6, ['pop'], flicker([3, 4, 5], [12, 16.5])),
  'lead-apron': P(2, ['swing'], swing(ALL, [12, 2.5], 5)),
  'dosimeter-badge': P(4, ['swing'], swing(ALL, [12, 3.5], 8)),
  'radiation-trefoil': P(4, ['swing'], swing(ALL, [12, 12.5], 30)),
  'infusion-pump': P(6, ['pop'], flicker([2, 3], [17, 10.75])),
  'chemo-port': P(3, ['pop'], pop(1, [10.5, 11.5], 0.15)),
}
