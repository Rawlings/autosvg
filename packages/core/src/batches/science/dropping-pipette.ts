// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'dropping-pipette': 'science',
  'reagent-bottle': 'science',
  'schlenk-flask': 'science',
  'three-neck-flask': 'science',
  'gas-syringe': 'science',
  'thistle-tube': 'science',
  'u-tube': 'science',
  'gas-jar': 'science',
}

export const recipes: Record<string, Recipe> = {
  'dropping-pipette': (p) => [
    path('M9.5 8V5.5a2.5 2.5 0 0 1 5 0V8'),
    rect(8, 8, 8, 2.5, R(1, p, 1.25)),
    path('M10 10.5V15l1.5 3h1l1.5-3v-4.5'),
    dot(12, 21),
  ],
  'reagent-bottle': (p) => [
    path('M10 6v2C7.5 8.5 6 10 6 12.5V19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6.5c0-2.5-1.5-4-4-4.5V6'),
    rect(8.5, 3, 7, 3, R(1, p, 1.5)),
    rect(9, 13, 6, 4, R(1, p, 2)),
  ],
  'schlenk-flask': () => [
    path('M8.5 3v6.8a6 6 0 1 0 4 0V3'),
    path('M7 3L14 3'),
    path('M12.5 6.5L20 6.5'),
    path('M17 4L17 9'),
  ],
  'three-neck-flask': () => [
    path(
      'M10.25 3V8.75C9.5 8.9 8.8 9.3 8.1 9.8L5.4 7.5L3.5 9.8L6.2 12.1C5.8 13 5.5 14 5.5 15a6.5 6.5 0 0 0 13 0C18.5 14 18.2 13 17.8 12.1L20.5 9.8L18.6 7.5L15.9 9.8C15.2 9.3 14.5 8.9 13.75 8.75V3',
    ),
    path('M5.59 16L18.41 16'),
  ],
  'gas-syringe': (p) => [
    rect(5, 8.5, 11, 7, R(1.5, p, 3.5)),
    path('M3 12L5 12'),
    path('M16 12L21 12'),
    path('M21 8L21 16'),
    path('M8.5 8.5L8.5 11.5'),
    path('M12 8.5L12 11.5'),
  ],
  'thistle-tube': () => [
    path('M9 3L15 3'),
    path('M9 3l1 3C8 7.5 8 11.5 11 12.5V21'),
    path('M15 3l-1 3c2 1.5 2 5.5-1 6.5V21'),
  ],
  'u-tube': () => [
    path('M5.5 3.5V14C5.5 17.6 8.4 20.5 12 20.5S18.5 17.6 18.5 14V3.5'),
    path('M9 3.5V14C9 15.7 10.3 17 12 17S15 15.7 15 14V3.5'),
    path('M3.5 3.5L9 3.5'),
    path('M15 3.5L20.5 3.5'),
    path('M5.5 9L9 9'),
    path('M15 13L18.5 13'),
  ],
  'gas-jar': (p) => [
    rect(7, 6, 10, 15, R(2, p, 5)),
    rect(5, 3, 14, 3, R(1, p, 1.5)),
    path('M10 17.5c-1.5-2 1.5-3.5 0-6'),
    path('M14 17.5c-1.5-2 1.5-3.5 0-6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'dropping-pipette': P(4, ['press'], press(0, [12, 8], 1)),
  'reagent-bottle': P(3, ['lift'], lift(1, [12, 6], 1.5)),
  'schlenk-flask': P(4, ['swing'], swing(3, [17, 6.5], 90)),
  'three-neck-flask': P(2, ['swing'], swing(ALL, [12, 21.5], 5)),
  'gas-syringe': P(6, ['press'], press([2, 3], [16, 12], 2)),
  'thistle-tube': P(3, ['pop'], pop(ALL, [12, 21], 0.1)),
  'u-tube': P(6, ['swing'], swing(ALL, [12, 12], 6)),
  'gas-jar': P(4, ['lift'], lift(1, [12, 6], 1.5)),
}
