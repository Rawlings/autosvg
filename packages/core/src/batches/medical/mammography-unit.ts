// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'mammography-unit': 'medical',
  'lightbox-viewer': 'medical',
  'tumor-cell': 'medical',
  'awareness-ribbon': 'medical',
  'dexa-scanner': 'medical',
  'c-arm-unit': 'medical',
  'radiotherapy-mask': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'mammography-unit': (p) => [
    rect(13.5, 2.5, 6, 19, R(2.5, p, 3)),
    rect(4.5, 3.5, 9, 4.5, R(1.5, p, 2.25)),
    path('M4 12L13.5 12'),
    rect(4, 15.5, 9.5, 3, R(1, p, 1.5)),
    path('M8.5 8L8.5 12'),
    path('M7 21.5L19.5 21.5'),
  ],
  'lightbox-viewer': (p) => [
    rect(2.5, 3.5, 19, 15, R(2, p, 7.5)),
    path('M12 6.5L12 15.5'),
    path(
      'M12 8.5C10 8.5 8 9.5 7.5 11.5M12 11.5C10.5 11.5 9 12.3 8.5 14M12 8.5C14 8.5 16 9.5 16.5 11.5M12 11.5C13.5 11.5 15 12.3 15.5 14',
    ),
    path('M6 18.5L6 21.5'),
    path('M18 18.5L18 21.5'),
  ],
  'tumor-cell': () => [
    path(
      'M11 3C13.5 2.5 14 5.5 16 6S20.5 6 20.5 9S18.5 12 19 14.5S19.5 19.5 17 20S14 19 12 20S8 22 6 20S6.5 16.5 4.5 14.5S2 12 3 9.5S6 8.5 7 7S9 3.5 11 3Z',
    ),
    path('M11.5 9C13.5 8 16.5 9 16 11.5S15 13.5 14 15S10 16 9 14S9.5 10 11.5 9Z'),
  ],
  'awareness-ribbon': () => [path('M7.5 21.5L15.5 9.5C17 7 16.5 2.5 12 2.5S7 7 8.5 9.5L16.5 21.5')],
  'dexa-scanner': (p) => [
    path('M2.5 18.5L21.5 18.5'),
    path('M4.5 18.5L4.5 21.5M19.5 18.5L19.5 21.5'),
    path('M19.5 18.5L19.5 6C19.5 4 18 2.5 16 2.5L10 2.5'),
    rect(6, 2.5, 7, 4, R(1.5, p, 2)),
    path('M7.5 10.5C6 9 4.5 11 6 12C4.5 13 6 15 7.5 13.5L14.5 13.5C16 15 17.5 13 16 12C17.5 11 16 9 14.5 10.5Z'),
  ],
  'c-arm-unit': (p) => [
    path('M16 3.5C9.5 3 5 6.5 5 11S9.5 19 16 18.5'),
    rect(14.5, 3.5, 6.5, 3, R(1, p, 1.5)),
    rect(14.5, 15.5, 6.5, 3, R(1, p, 1.5)),
    path('M5 12L3 12'),
    path('M7.5 16.24L7.5 21M3.5 21L13.5 21'),
  ],
  'radiotherapy-mask': (p) => [
    path('M6.5 17C5 14.5 4.5 12.5 4.5 10C4.5 5.5 7.5 2.5 12 2.5S19.5 5.5 19.5 10C19.5 12.5 19 14.5 17.5 17'),
    path('M8 9L10.5 9M13.5 9L16 9M12 9.5L12 12.5M10.5 14.8L13.5 14.8'),
    rect(2.5, 17, 19, 4.5, R(1.5, p, 2.25)),
    dot(5.5, 19.5),
    dot(18.5, 19.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'mammography-unit': P(6, ['press'], press([2, 4], [8.75, 12], 1.5)),
  'lightbox-viewer': P(5, ['lift'], flicker([1, 2], [12, 11])),
  'tumor-cell': P(2, ['rattle'], rattle(ALL, [11.5, 12.05], 0.8)),
  'awareness-ribbon': P(1, ['swing'], swing(ALL, [12, 2.5], 8)),
  'dexa-scanner': P(5, ['lift'], lift([2, 3], [12.75, 10.5], 1)),
  'c-arm-unit': P(5, ['swing'], swing([0, 1, 2], [13, 11], 10)),
  'radiotherapy-mask': P(5, ['press'], press([0, 1], [12, 17], 0.8)),
}
