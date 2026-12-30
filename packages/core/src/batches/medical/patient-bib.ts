// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'patient-bib': 'medical',
  'dental-x-ray-unit': 'medical',
  'dental-compressor': 'medical',
  'ultrasonic-cleaner': 'medical',
  'tooth-shade-guide': 'medical',
  'dental-handpiece': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'patient-bib': () => [
    path(
      'M7 6.5C4.5 6 4.5 8 4.5 9V19.5C4.5 20.6 5.4 21.5 6.5 21.5H17.5C18.6 21.5 19.5 20.6 19.5 19.5V9C19.5 8 19.5 6 17 6.5C16.5 9.5 14.5 11 12 11S7.5 9.5 7 6.5z',
    ),
    dot(8.5, 3.5),
    dot(12, 3),
    dot(15.5, 3.5),
    path('M7 16.5L17 16.5'),
  ],
  'dental-x-ray-unit': (p) => [
    path('M4 3L4 21'),
    pline(
      [
        [4, 3],
        [11, 3],
        [15.5, 5],
      ],
      [0, 2, 0],
      p,
    ),
    rect(10.5, 5, 10, 5.5, R(2.75, p, 2.75)),
    poly(
      [
        [13, 10.5],
        [18, 10.5],
        [19, 13],
        [12, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M15.5 17C14.5 17 13.8 15.8 12.8 16C11.5 16.3 11.8 18 12.3 19C12.8 20 12.8 21.5 13.8 21S14.5 19 15.5 19S16.2 20.5 17.2 21S18.2 20 18.7 19C19.2 18 19.5 16.3 18.2 16C17.2 15.8 16.5 17 15.5 17Z',
    ),
  ],
  'dental-compressor': (p) => [
    rect(2.5, 11, 19, 7.5, R(3.75, p, 3.75)),
    rect(5, 5.5, 7.5, 5.5, R(1.5, p, 2.75)),
    round(17, 6.5, 2.5, p),
    path('M16.75 9L16.75 11'),
    path('M7 18.5L7 21'),
    path('M17 18.5L17 21'),
  ],
  'ultrasonic-cleaner': (p) => [
    rect(3, 11, 18, 10.5, R(2.5, p, 5.25)),
    path('M3 14.5Q5.25 13 7.5 14.5T12 14.5T16.5 14.5T21 14.5'),
    dot(14.5, 18.5),
    dot(17.5, 18.5),
    path('M7.5 8C9.5 6.3 14.5 6.3 16.5 8'),
    path('M5.5 5C9 2 15 2 18.5 5'),
  ],
  'tooth-shade-guide': (p) => [
    rect(2.5, 17.5, 19, 4, R(1.5, p, 2)),
    path('M3.5 5.5C3.5 3.5 8 3.5 8 5.5C8 8 7.3 11.5 5.75 11.5S3.5 8 3.5 5.5z'),
    path('M5.75 11.5L5.75 17.5'),
    path('M9.75 4.5C9.75 2.5 14.25 2.5 14.25 4.5C14.25 7 13.55 10.5 12 10.5S9.75 7 9.75 4.5z'),
    path('M12 10.5L12 17.5'),
    path('M16 5.5C16 3.5 20.5 3.5 20.5 5.5C20.5 8 19.8 11.5 18.25 11.5S16 8 16 5.5z'),
    path('M18.25 11.5L18.25 17.5'),
  ],
  'dental-handpiece': (p) => [
    rect(3, 3.5, 5, 6.5, R(1.5, p, 2.5)),
    path('M8 5L11.5 5L21 12.5L18 16L10 9L8 9'),
    path('M5.5 10L5.5 14.5'),
    path('M19.5 14.25C21 16.5 20 19 17.5 21'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'patient-bib': P(5, ['swing'], swing(ALL, [12, 2.5], 5)),
  'dental-x-ray-unit': P(5, ['swing'], swing([2, 3], [15.5, 5], 8)),
  'dental-compressor': P(6, ['rattle'], rattle([0, 1, 2, 3], [12, 18.5], 1)),
  'ultrasonic-cleaner': P(6, ['flicker'], flicker([4, 5], [12, 8])),
  'tooth-shade-guide': P(7, ['stagger'], ...stagger([1, 3, 5], { x: 0, y: -1 })),
  'dental-handpiece': P(4, ['rattle'], rattle([0, 2], [5.5, 9], 0.8)),
}
