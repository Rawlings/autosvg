// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bed-table-tray': 'health',
  'pendant-alarm': 'health',
  'fall-sensor': 'health',
  'large-button-phone': 'health',
  'talking-clock': 'health',
  'photo-memory-book': 'health',
  'weighted-cutlery': 'health',
  'two-handled-cup': 'health',
  'nosey-cup': 'health',
  'jar-opener': 'health',
  'key-turner': 'health',
}

export const recipes: Record<string, Recipe> = {
  'bed-table-tray': (p) => [
    rect(2.5, 9.5, 19, 3, R(1, p, 1.5)),
    path('M5 12.5L5 19.5'),
    path('M19 12.5L19 19.5'),
    path('M13.5 9.5L13.5 5L17.5 5L17.5 9.5M17.5 6L18.5 6C20.5 6 20.5 8.5 18.5 8.5L17.5 8.5'),
    path('M5 9.5C5 7.5 6.2 6 8 6S11 7.5 11 9.5'),
  ],
  'pendant-alarm': (p) => [
    path('M6 2.5C6 6.5 8.5 10 12 10.5C15.5 10 18 6.5 18 2.5'),
    round(12, 16, 5.5, p),
    round(12, 16, 2, p),
    path('M3.5 13C2.2 15 2.2 17 3.5 19'),
    path('M20.5 13C21.8 15 21.8 17 20.5 19'),
  ],
  'fall-sensor': (p) => [
    round(6, 13, 2, p),
    path('M8.5 15L13.5 16.5L16.5 13M13.5 16.5L15.5 21.5'),
    path('M2.5 21.5L21.5 21.5'),
    path('M15 7.5C16 6.5 18 6.5 19 7.5'),
    path('M13 5C15 2.5 19 2.5 21 5'),
  ],
  'large-button-phone': (p) => [
    path('M2.5 7.5C2.5 4.5 6.5 3 12 3S21.5 4.5 21.5 7.5L21.5 9L17 9L17 7L7 7L7 9L2.5 9Z'),
    path('M5.5 11L18.5 11L20.5 21L3.5 21Z'),
    rect(8, 13, 2.5, 2, R(0.5, p, 1)),
    rect(13.5, 13, 2.5, 2, R(0.5, p, 1)),
    rect(8, 17, 2.5, 2, R(0.5, p, 1)),
    rect(13.5, 17, 2.5, 2, R(0.5, p, 1)),
  ],
  'talking-clock': (p) => [
    round(9, 13, 6.5, p),
    pline(
      [
        [9, 9.5],
        [9, 13],
        [11.5, 14.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M17.5 8C19 9.5 19 11.5 18 13'),
    path('M19.5 5C22 8 22 12 20 15'),
  ],
  'photo-memory-book': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    path('M8 3L8 21'),
    rect(11, 7, 6, 6, R(1, p, 3)),
    path('M11 12L13 10L15 13'),
    path('M11 17L17 17'),
  ],
  'weighted-cutlery': (p) => [
    path('M7 3L7 7C7 8.5 8 9.5 9 9.5S11 8.5 11 7L11 3M9 3L9 11'),
    rect(7, 11, 4, 10.5, R(2, p, 2)),
    path('M16 3C14 4 13.5 6 13.5 8S14.5 11 15.5 11L16 11L16 3Z'),
    rect(13.5, 11, 4, 10.5, R(2, p, 2)),
  ],
  'two-handled-cup': () => [
    path('M7 5L17 5L17 14C17 17 15 19 12 19S7 17 7 14Z'),
    path('M7 8L5 8C3.3 8 2.5 9 2.5 10.5S3.5 14 5.5 14L7 14'),
    path('M17 8L19 8C20.7 8 21.5 9 21.5 10.5S20.5 14 18.5 14L17 14'),
  ],
  'nosey-cup': () => [
    path('M3.5 4L6 4C6 10 14 10 14 4L15.5 4L15.5 15C15.5 18.5 13 20.5 9.5 20.5S3.5 18.5 3.5 15Z'),
    path('M15.5 8.5L17 8.5C19 8.5 20.5 10 20.5 12S19 15.5 17 15.5L15.5 15.5'),
  ],
  'jar-opener': (p) => [
    rect(4, 11.5, 12, 10, R(3, p, 5)),
    rect(5, 8, 10, 3.5, R(1, p, 1.75)),
    pline(
      [
        [15, 9.75],
        [17.5, 9.75],
        [21, 5.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M4 6C5.5 2 13 1.5 15.5 5'),
    path('M16 2.5L15.5 5L13 4.5'),
  ],
  'key-turner': (p) => [
    rect(2.5, 8, 9, 12, R(4, p, 4.5)),
    round(7, 14, 1.5, p),
    path('M11.5 14L21.5 14'),
    path('M16 14L16 17.5'),
    path('M20 14L20 17.5'),
    path('M12 6.5C14.5 3.5 18.5 4 20 7.5'),
    path('M20.5 4.5L20 7.5L17 7'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bed-table-tray': P(5, ['press'], press(ALL, [12, 19.5], 1)),
  'pendant-alarm': P(5, ['swing'], swing([0, 1, 2], [12, 2.5], 8)),
  'fall-sensor': P(5, ['rattle'], rattle([3, 4], [17, 5.31], 0.8)),
  'large-button-phone': P(6, ['rattle'], rattle(0, [12, 6], 0.9)),
  'talking-clock': P(4, ['pop'], pop([2, 3], [17.5, 10], 0.1)),
  'photo-memory-book': P(5, ['swing'], swing(ALL, [4, 12], 6)),
  'weighted-cutlery': P(4, ['press'], press(ALL, [12.25, 21.5], 1)),
  'two-handled-cup': P(3, ['swing'], swing(ALL, [12, 19], 8)),
  'nosey-cup': P(2, ['swing'], swing(ALL, [12, 20.5], 8)),
  'jar-opener': P(5, ['swing'], swing([3, 4], [10, 9.75], 12)),
  'key-turner': P(7, ['swing'], swing(ALL, [2.5, 12.25], 8)),
}
