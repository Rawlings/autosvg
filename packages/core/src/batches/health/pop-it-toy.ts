// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, pulse, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pop-it-toy': 'health',
  'tangle-toy': 'health',
  'chew-necklace': 'health',
  'sensory-swing': 'health',
  'calm-jar': 'health',
  'hug-heart': 'health',
  'smiling-mask': 'health',
  'worried-face': 'health',
  'sad-face': 'health',
  'calm-face': 'health',
}

export const recipes: Record<string, Recipe> = {
  'pop-it-toy': (p) => [
    rect(2.5, 4.5, 19, 15, R(4, p, 7.5)),
    round(7, 9.5, 1.5, p),
    round(12, 9.5, 1.5, p),
    round(17, 9.5, 1.5, p),
    round(7, 14.5, 1.5, p),
    round(12, 14.5, 1.5, p),
    round(17, 14.5, 1.5, p),
  ],
  'tangle-toy': () => [
    path('M7.5 3.5C12 2 12 8 15.5 9S22 10.5 20.5 15S14.5 15.5 12.5 18.5S6 23 4 19.5S7 15 6.5 11.5S3 5 7.5 3.5Z'),
    path('M12.16 5.73L10 7.5'),
    path('M16 13.8L17.2 17.32'),
    path('M7.8 17L10 19.5'),
    path('M4 8.5L7 7.8'),
  ],
  'chew-necklace': (p) => [
    path('M8.5 12.5C5 10 3.5 7 3.5 2.5M15.5 12.5C19 10 20.5 7 20.5 2.5'),
    rect(8, 12.5, 8, 9, R(3.5, p, 4)),
    path('M10.5 16L13.5 16'),
    path('M10.5 18.5L13.5 18.5'),
  ],
  'sensory-swing': () => [
    path('M8 2.5L16 2.5'),
    path('M12 2.5L12 6'),
    path('M12 6C7 8.5 4.5 12 4.5 15.5C4.5 19 8 21.5 12 21.5S19.5 19 19.5 15.5C19.5 12 17 8.5 12 6Z'),
    path('M12 6C10.5 9.5 8.5 12 8.5 14.5C8.5 16.5 10 17.5 12 17.5S15.5 16.5 15.5 14.5C15.5 12 13.5 9.5 12 6Z'),
  ],
  'calm-jar': (p) => [
    rect(7, 2.5, 10, 3, R(1, p, 1.5)),
    path('M8 5.5C8 8 5 8 5 11L5 19A2.5 2.5 0 0 0 7.5 21.5L16.5 21.5A2.5 2.5 0 0 0 19 19L19 11C19 8 16 8 16 5.5'),
    path('M5 12C7.5 10.5 9.5 13.5 12 12S16.5 10.5 19 12'),
    dot(9, 17.5),
    dot(13, 15.5),
    dot(15, 18.5),
  ],
  'hug-heart': () => [
    path('M12 19.5S4.5 15 4.5 9A4 4 0 0 1 12 7A4 4 0 0 1 19.5 9C19.5 15 12 19.5 12 19.5Z'),
    path('M2.5 6.5C2 12.5 4.5 15.5 9 15C11.5 14.5 12.5 13 11.5 12.2S9 12.5 8 12.5'),
    path('M21.5 6.5C22 12.5 19.5 15.5 15 15C12.5 14.5 11.5 13 12.5 12.2S15 12.5 16 12.5'),
  ],
  'smiling-mask': () => [
    path('M4 3.5C6.5 4.5 9 5 12 5S17.5 4.5 20 3.5L20 10.5C20 16.5 16 21 12 21S4 16.5 4 10.5Z'),
    path('M7 9.5C8 8 9.5 8 10.5 9.5'),
    path('M13.5 9.5C14.5 8 16 8 17 9.5'),
    path('M8 13.5C9 17.5 15 17.5 16 13.5Z'),
  ],
  'worried-face': (p) => [
    round(12, 12, 9, p),
    path('M7.5 9.5L9.5 8'),
    path('M16.5 9.5L14.5 8'),
    dot(9, 12),
    dot(15, 12),
    path('M8.5 16.5C9.5 15 10.5 15 12 16S14.5 17 15.5 15.5'),
  ],
  'sad-face': (p) => [round(12, 12, 9, p), dot(9, 10), dot(15, 10), path('M8.5 16.5C10.5 14 13.5 14 15.5 16.5')],
  'calm-face': (p) => [
    round(12, 12, 9, p),
    path('M7.5 10.5C8.3 11.5 9.7 11.5 10.5 10.5'),
    path('M13.5 10.5C14.3 11.5 15.7 11.5 16.5 10.5'),
    path('M9 15C10.5 16.5 13.5 16.5 15 15'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pop-it-toy': P(7, ['pop'], pop(1, [7, 9.5], -0.25), pop(5, [12, 14.5], -0.25)),
  'tangle-toy': P(5, ['twist'], swing(ALL, [12, 12], 30)),
  'chew-necklace': P(4, ['swing'], swing([1, 2, 3], [12, 12.5], 10)),
  'sensory-swing': P(4, ['swing'], swing([1, 2, 3], [12, 2.5], 8)),
  'calm-jar': P(6, ['swirl'], ...stagger([3, 4, 5], { x: 0, y: 1 })),
  'hug-heart': P(3, ['hug'], pop([1, 2], [12, 11.5], -0.08)),
  'smiling-mask': P(4, ['tilt'], swing(ALL, [12, 11.5], 8)),
  'worried-face': P(6, ['tremble'], rattle([3, 4, 5], [12, 14], 0.8)),
  'sad-face': P(
    4,
    ['droop'],
    on(3, [12, 15.56], pulse(1, { t: 0, w: 0.6, y: 1 }), pulse(1, { t: 0.6, w: 0.4, y: -0.4 })),
  ),
  'calm-face': P(4, ['breathe'], pop([1, 2, 3], [12, 12], 0.08)),
}
