// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ribbon-rosette': 'files',
  'visa-document': 'files',
  'redacted-document': 'files',
  'document-stack': 'files',
  'paper-shredder': 'files',
  'desk-tray': 'files',
  'wall-calendar': 'files',
}

export const recipes: Record<string, Recipe> = {
  'ribbon-rosette': (p) => [
    round(12, 9, 6, p),
    round(12, 9, 2.5, p),
    path('M8.56 13.92L6.5 21L9.5 19.5L11 21.5L12 15'),
    path('M15.44 13.92L17.5 21L14.5 19.5L13 21.5L12 15'),
  ],
  'visa-document': (p) => [
    rect(4, 3, 16, 18, R(2, p, 8)),
    round(12, 10, 4, p),
    path('M12 6C9.5 8.5 9.5 11.5 12 14C14.5 11.5 14.5 8.5 12 6Z'),
    path('M8 10L16 10'),
    path('M8 17.5L16 17.5'),
  ],
  'redacted-document': (p) => [
    path('M14.5 3L7 3A2 2 0 0 0 5 5L5 19A2 2 0 0 0 7 21L17 21A2 2 0 0 0 19 19L19 7.5Z'),
    rect(8, 8.5, 6, 2.5, R(0.5, p, 1.25)),
    rect(8, 14.5, 8, 2.5, R(0.5, p, 1.25)),
  ],
  'document-stack': (p) => [
    rect(4, 7, 12, 14, R(2, p, 6)),
    pline(
      [
        [8, 7],
        [8, 3],
        [20, 3],
        [20, 17],
        [16, 17],
      ],
      [0, 2, 2, 2, 0],
      p,
    ),
    path('M7.5 12L12.5 12'),
    path('M7.5 16L12.5 16'),
  ],
  'paper-shredder': (p) => [
    pline(
      [
        [6.5, 10],
        [6.5, 2.5],
        [14, 2.5],
        [17.5, 6],
        [17.5, 10],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
    path('M9.5 6.5L14 6.5'),
    rect(3, 10, 18, 5, R(1.5, p, 2.5)),
    path('M6.5 15L6.5 20.5M9.25 15L9.25 18.5M12 15L12 21M14.75 15L14.75 18.5M17.5 15L17.5 20.5'),
  ],
  'desk-tray': (p) => [
    pline(
      [
        [3, 13],
        [3, 20],
        [21, 20],
        [21, 13],
      ],
      [0, 2, 2, 0],
      p,
    ),
    pline(
      [
        [3, 13],
        [8, 13],
        [9.5, 15.5],
        [14.5, 15.5],
        [16, 13],
        [21, 13],
      ],
      [0, 1, 1, 1, 1, 0],
      p,
    ),
    pline(
      [
        [6, 13],
        [6, 4],
        [18, 4],
        [18, 13],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9 8.5L15 8.5'),
  ],
  'wall-calendar': (p) => [
    rect(3.5, 4.5, 17, 16.5, R(2, p, 8.25)),
    path('M8 2.5L8 6.5M16 2.5L16 6.5'),
    path('M3.5 9.5L20.5 9.5'),
    path('M9.2 9.5L9.2 21M14.8 9.5L14.8 21'),
    path('M3.5 15.25L20.5 15.25'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ribbon-rosette': P(4, ['sway'], swing([2, 3], [12, 9], 6)),
  'visa-document': P(5, ['stamp'], pop([1, 2, 3], [12, 10], 0.12)),
  'redacted-document': P(3, ['censor'], ...stagger([1, 2], { x: 1, y: 0 })),
  'document-stack': P(4, ['lift'], lift(1, [14, 10], 1)),
  'paper-shredder': P(4, ['shred'], lift([0, 1], [12, 10], -1.5)),
  'desk-tray': P(4, ['drop'], lift([2, 3], [12, 13], 1.2)),
  'wall-calendar': P(5, ['swing'], swing(ALL, [12, 3], 4)),
}
