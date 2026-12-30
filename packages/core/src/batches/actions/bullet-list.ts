// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, on, P, type PoseSpec, pop, pulse, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, pline, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bullet-list': 'actions',
  'numbered-list': 'actions',
  'indent-lines': 'actions',
  'align-center-lines': 'actions',
  'line-spacing': 'actions',
  'text-box': 'actions',
  'quote-marks': 'actions',
  'emoji-sticker': 'actions',
  'attachment-clip': 'actions',
  'table-merge-cells': 'actions',
}

export const recipes: Record<string, Recipe> = {
  'bullet-list': () => [dot(4, 6), dot(4, 12), dot(4, 18), path('M9 6h11M9 12h11M9 18h11')],
  'numbered-list': () => [
    path('M3.5 4.5L5.2 3.5L5.2 9'),
    path('M3.5 16.5C3.5 14.5 7 14.5 7 16.5C7 17.7 5.5 18.5 3.5 21L7 21'),
    path('M11 6h10M11 12h10M11 18h10'),
  ],
  'indent-lines': (p) => [
    path('M3 4L21 4'),
    path('M11 9.5L21 9.5'),
    path('M11 14.5L21 14.5'),
    path('M3 20L21 20'),
    pline(
      [
        [3.5, 8.5],
        [7, 12],
        [3.5, 15.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'align-center-lines': () => [path('M3 5L21 5'), path('M7 10L17 10'), path('M4.5 15L19.5 15'), path('M8 20L16 20')],
  'line-spacing': () => [
    path('M11 6h10M11 12h10M11 18h10'),
    path('M5.5 4L5.5 20'),
    path('M3 6.5L5.5 4L8 6.5'),
    path('M3 17.5L5.5 20L8 17.5'),
  ],
  'text-box': (p) => [
    rect(2.5, 2.5, 4, 4, R(0.5, p, 2)),
    rect(17.5, 2.5, 4, 4, R(0.5, p, 2)),
    rect(2.5, 17.5, 4, 4, R(0.5, p, 2)),
    rect(17.5, 17.5, 4, 4, R(0.5, p, 2)),
    path('M6.5 4.5L17.5 4.5M19.5 6.5L19.5 17.5M17.5 19.5L6.5 19.5M4.5 17.5L4.5 6.5'),
    path('M8.5 9L15.5 9M12 9L12 16'),
  ],
  'quote-marks': () => [
    path('M4 6L10 6L10 12C10 15.5 8 17.5 4.5 18.5L4.5 15.7C6.2 15 7 13.9 7 12.5L4 12.5Z'),
    path('M14 6L20 6L20 12C20 15.5 18 17.5 14.5 18.5L14.5 15.7C16.2 15 17 13.9 17 12.5L14 12.5Z'),
  ],
  'emoji-sticker': () => [
    path('M12 3c-5 0-9 4-9 9s4 9 9 9c0-5 4-9 9-9c0-5-4-9-9-9z'),
    path('M12 21L21 12'),
    dot(9, 9),
    dot(14, 9),
    path('M8 13C9.5 15 12.5 15 14 13'),
  ],
  'attachment-clip': () => [
    path(
      'M20.5 11.5L12.5 19.5C10.5 21.5 7.3 21.5 5.3 19.5S3.3 14.3 5.3 12.3L13.8 3.8C15.1 2.5 17.3 2.5 18.6 3.8S19.9 7.3 18.6 8.6L10.2 17C9.5 17.7 8.5 17.7 7.8 17S7.1 15.3 7.8 14.6L15.5 7',
    ),
  ],
  'table-merge-cells': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    path('M2.5 12L21.5 12'),
    path('M12 12L12 20'),
    path('M6 8L10 8M8.5 6.5L10 8L8.5 9.5'),
    path('M18 8L14 8M15.5 6.5L14 8L15.5 9.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bullet-list': P(4, ['list'], ...stagger([0, 1, 2], { x: 1, y: 0 })),
  'numbered-list': P(3, ['count'], pop([0, 1], [5.25, 12.25], 0.2)),
  'indent-lines': P(5, ['indent'], lift(4, [5.15, 12], 0), ...stagger([4], { x: 1.5, y: 0 })),
  'align-center-lines': P(4, ['centre'], pop([1, 3], [12, 15], 0.2)),
  'line-spacing': P(4, ['space'], lift(2, [5.5, 5.25], -0.8), lift(3, [5.5, 18.75], 0.8)),
  'text-box': P(6, ['type'], pop(5, [12, 12.5], 0.2)),
  'quote-marks': P(2, ['quote'], lift([0, 1], [12, 12.25], 1)),
  'emoji-sticker': P(5, ['peel'], swing(ALL, [12, 12], 8)),
  'attachment-clip': P(1, ['clip'], swing(ALL, [12.15, 11.91], 10)),
  'table-merge-cells': P(
    5,
    ['merge'],
    on(3, [8, 8], pulse(1, { t: 0, w: 0.6, x: 1 })),
    on(4, [16, 8], pulse(1, { t: 0.2, w: 0.6, x: -1 })),
  ),
}
