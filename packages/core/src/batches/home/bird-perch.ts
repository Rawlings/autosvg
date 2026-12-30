// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bird-perch': 'home',
  'horse-stable': 'home',
  'kennel-crate': 'home',
  'pet-stroller': 'home',
  'poop-bag-dispenser': 'home',
  'treat-jar': 'home',
  'pet-fountain': 'home',
  'automatic-feeder': 'home',
}

export const recipes: Record<string, Recipe> = {
  'bird-perch': () => [
    path(
      'M7.5 7.5C7.5 4.8 9 3 11.3 3C13.5 3 15 4.8 15 6.5L17 7.5L15 8.5C15 11 13.5 12.5 11 12.5H7L3.5 14.5L5.5 11C7 10.5 7.5 9.5 7.5 7.5Z',
    ),
    dot(12, 6),
    path('M3.5 15L21 15'),
    path('M12 15L12 21.5'),
    path('M7 21.5L17 21.5'),
  ],
  'horse-stable': () => [
    path('M3 21.5V9L12 2.5L21 9V21.5'),
    path('M3 21.5L21 21.5'),
    rect(7, 15, 10, 6.5, 0),
    path('M7 15L17 21.5M17 15L7 21.5'),
    path('M9 15V12C9 10 10 9 11 8.8V6.5L13 8.8C14.8 9.5 15.8 11 16.8 12.8C16.8 14.5 14.8 14.8 13.8 13L13 13V15'),
  ],
  'kennel-crate': () => [
    path(
      'M2.5 19.5V11C2.5 7.5 5 6 8 6H16C19 6 21.5 7.5 21.5 11V19.5C21.5 20.5 20.5 21 19.5 21H4.5C3.5 21 2.5 20.5 2.5 19.5Z',
    ),
    path('M9 6V3.5H15V6'),
    path('M7 21V13C7 8.5 17 8.5 17 13V21'),
    path('M10.3 9.9V21M13.7 9.9V21'),
    path('M2.5 13.5H4.8M19.2 13.5H21.5'),
  ],
  'pet-stroller': (p) => [
    path('M3.5 10.5L17.5 10.5C17.5 14 14.5 16 10.5 16S3.5 14 3.5 10.5Z'),
    path('M6.5 10.5L6.5 3L9 5L12 5L14.5 3L14.5 10.5'),
    path('M8.8 7.3L8.8 8.3M12.2 7.3L12.2 8.3'),
    path('M17.5 10.5L18.8 6L20.8 6M8 15.7L6.4 18.05M13 15.7L14.6 18.05'),
    round(6, 19.5, 1.5, p),
    round(15, 19.5, 1.5, p),
  ],
  'poop-bag-dispenser': (p) => [
    rect(3.5, 4, 14, 8, R(4, p, 4)),
    path('M7.5 8L13.5 8'),
    path('M16.5 5.5C19.5 2.5 22.5 5.5 20 8.5C19 9.5 18 9.3 17.38 8.97'),
    path('M8 12L6 19.5C8 18.5 9 20.5 11 19.5S13.5 19 15 19.5L13 12'),
  ],
  'treat-jar': (p) => [
    rect(6, 2.5, 12, 3.5, R(1, p, 1.75)),
    path(
      'M7 6C7 7.5 4.5 8 4.5 10.5V19C4.5 20.4 5.6 21.5 7 21.5H17C18.4 21.5 19.5 20.4 19.5 19V10.5C19.5 8 17 7.5 17 6',
    ),
    path(
      'M9.5 12.8C8.5 11.3 6.8 13 8.2 14C6.8 15 8.5 16.7 9.5 15.2H14.5C15.5 16.7 17.2 15 15.8 14C17.2 13 15.5 11.3 14.5 12.8Z',
    ),
  ],
  'pet-fountain': () => [
    path('M3 14H21L19 20C18.7 21 18 21.5 17 21.5H7C6 21.5 5.3 21 5 20Z'),
    path('M9 14V11.5C9 9.5 15 9.5 15 11.5V14'),
    path('M12 10L12 5C12 3 8.5 2.8 7 5.5S6.5 10 6.5 11'),
    path('M12 5C12.5 3 15.5 2.8 17 5.5S17.5 10 17.5 11'),
    path('M6 17.5L18 17.5'),
  ],
  'automatic-feeder': (p) => [
    path('M7 4C7 3.2 7.7 2.5 8.5 2.5H15.5C16.3 2.5 17 3.2 17 4V14H7Z'),
    path('M7 14L4 21.5H20L17 14'),
    path('M10 14V16.5H14V14'),
    dot(10, 19),
    dot(12.5, 19),
    round(12, 8, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bird-perch': P(5, ['bob'], lift([0, 1], [10.25, 14.5], 1)),
  'horse-stable': P(5, ['nod'], press(4, [12.9, 15], 1)),
  'kennel-crate': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  'pet-stroller': P(6, ['roll'], swing(ALL, [12.15, 21], 4)),
  'poop-bag-dispenser': P(4, ['sway'], swing(3, [10.5, 12], 8)),
  'treat-jar': P(3, ['lift'], lift(0, [12, 4.25], 1.2)),
  'pet-fountain': P(5, ['flow'], rattle([2, 3], [12, 7.24], 0.8)),
  'automatic-feeder': P(6, ['pour'], rattle([3, 4], [11.25, 19], 0.8)),
}
