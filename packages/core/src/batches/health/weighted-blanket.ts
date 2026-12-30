// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, press, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'weighted-blanket': 'health',
  'light-therapy-lamp': 'health',
  'journal-with-lock': 'health',
  'mood-tracker': 'health',
  'gratitude-jar': 'health',
  'meditating-figure': 'health',
  'lotus-flower': 'health',
  'singing-bowl': 'health',
  'zen-garden': 'health',
  'sleep-mask': 'health',
}

export const recipes: Record<string, Recipe> = {
  'weighted-blanket': () => [
    path('M4.5 3.5L19.5 3.5A1.5 1.5 0 0 1 21 5L21 18C18 20.5 15 17 12 18S6 21 3 18L3 5A1.5 1.5 0 0 1 4.5 3.5Z'),
    path('M3 8.5L21 8.5'),
    path('M9 8.5L9 19.05'),
    path('M15 8.5L15 18.14'),
    path('M3 13.5L21 13.5'),
  ],
  'light-therapy-lamp': (p) => [
    rect(4, 3, 16, 14.5, R(2, p, 7.25)),
    path('M12 17.5L12 21'),
    path('M7 21L17 21'),
    round(12, 10, 2, p),
    path('M12 5L12 6.8M12 13.6L12 15.4M6.8 10.2L8.6 10.2M15.4 10.2L17.2 10.2'),
  ],
  'journal-with-lock': (p) => [
    rect(3.5, 2.5, 14, 19, R(2, p, 7)),
    path('M7.5 2.5L7.5 21.5'),
    rect(14, 12, 7, 6, R(1.2, p, 3)),
    path('M15.5 12L15.5 10.5A2 2 0 0 1 19.5 10.5L19.5 12'),
  ],
  'mood-tracker': (p) => [
    rect(3, 4.5, 18, 16.5, R(2, p, 8.25)),
    path('M3 9L21 9'),
    path('M8 2.5L8 6'),
    path('M16 2.5L16 6'),
    round(12, 15, 4, p),
    dot(10.5, 14),
    dot(13.5, 14),
    path('M10 16.5C11 17.5 13 17.5 14 16.5'),
  ],
  'gratitude-jar': (p) => [
    rect(7, 2.5, 10, 3, R(1, p, 1.5)),
    path('M8 5.5C8 8 5 8 5 11L5 19A2.5 2.5 0 0 0 7.5 21.5L16.5 21.5A2.5 2.5 0 0 0 19 19L19 11C19 8 16 8 16 5.5'),
    path('M12 18S8.5 16 8.5 13.5A1.8 1.8 0 0 1 12 12.8A1.8 1.8 0 0 1 15.5 13.5C15.5 16 12 18 12 18Z'),
  ],
  'meditating-figure': (p) => [
    round(12, 5, 2.5, p),
    path('M8 15.5C8 11.5 9.5 9.5 12 9.5S16 11.5 16 15.5'),
    path('M3 20C4 17.5 6.5 16.5 12 19.5C17.5 16.5 20 17.5 21 20C18 22 15 21.5 12 19.5C9 21.5 6 22 3 20Z'),
    path('M8 15.5L6.01 17.67'),
    path('M16 15.5L17.99 17.67'),
  ],
  'lotus-flower': () => [
    path('M12 4.5C14.5 7 15.5 9.5 15.5 12S14 17 12 18.5C10 17 8.5 14.5 8.5 12S9.5 7 12 4.5Z'),
    path('M12 18.5C8.5 19 4.5 16.5 4 9.5C7 9.5 10 11 11 13.5'),
    path('M12 18.5C15.5 19 19.5 16.5 20 9.5C17 9.5 14 11 13 13.5'),
    path('M12 18.5C9 20.5 4.5 19.5 2.5 15.5C4 14.7 6 14.7 7.5 15.5'),
    path('M12 18.5C15 20.5 19.5 19.5 21.5 15.5C20 14.7 18 14.7 16.5 15.5'),
  ],
  'singing-bowl': () => [
    path('M3 12.5L16.5 12.5C16.5 16.5 14 19.5 9.75 19.5S3 16.5 3 12.5Z'),
    path('M6 21.5L13.5 21.5'),
    path('M16.5 9.5L20.5 3.5'),
    path('M17 8.8L15.5 11'),
    path('M5.5 8.5C7.5 6.7 11.5 6.7 13.5 8.5'),
    path('M3.5 5.5C6.5 2.5 12.5 2.5 15.5 5.5'),
  ],
  'zen-garden': (p) => [
    rect(2.5, 4, 19, 16, R(2, p, 8)),
    round(14.5, 12, 2, p),
    path('M14.5 6.8A5.2 5.2 0 0 0 14.5 17.2'),
    path('M6.5 4C5 6.5 8 9.5 6.5 12S8 17.5 6.5 20'),
  ],
  'sleep-mask': () => [
    path(
      'M3 11C3 8.5 6 7.5 12 7.5S21 8.5 21 11S19.5 16.5 16.5 16.5C14 16.5 13.5 14 12 14S10 16.5 7.5 16.5C4.5 16.5 3 13.5 3 11Z',
    ),
    path('M6.5 11.5C7.5 12.7 9 12.7 10 11.5'),
    path('M14 11.5C15 12.7 16.5 12.7 17.5 11.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'weighted-blanket': P(5, ['settle'], press(ALL, [12, 19.58], 0.9)),
  'light-therapy-lamp': P(5, ['shine'], pop([3, 4], [12, 10.2], 0.12)),
  'journal-with-lock': P(4, ['lock'], lift(3, [17.5, 10.25], 0.9)),
  'mood-tracker': P(8, ['pop'], pop([4, 5, 6, 7], [12, 15], 0.12)),
  'gratitude-jar': P(3, ['pop'], pop(2, [12, 15], 0.15)),
  'meditating-figure': P(5, ['breathe'], lift([0, 1], [12, 9], 0.9)),
  'lotus-flower': P(5, ['bloom'], swing([1, 3], [12, 18.5], -6), swing([2, 4], [12, 18.5], 6)),
  'singing-bowl': P(6, ['ring'], ...stagger([4, 5], { x: 0, y: -0.9 })),
  'zen-garden': P(
    4,
    ['rake'],
    on([2, 3], [10.28, 12], pulse(1, { t: 0, w: 0.6, x: -1 }), pulse(1, { t: 0.6, w: 0.4, x: 0.4 })),
  ),
  'sleep-mask': P(3, ['rest'], swing(ALL, [12, 8], 5)),
}
