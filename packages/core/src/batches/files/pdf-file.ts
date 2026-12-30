// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pdf-file': 'files',
  'csv-file': 'files',
  'audio-file': 'files',
  'video-file': 'files',
  'image-file': 'files',
  'locked-file': 'files',
  'shared-folder': 'files',
  'folder-tree': 'files',
  'file-search': 'files',
  'file-warning': 'files',
}

export const recipes: Record<string, Recipe> = {
  'pdf-file': (p) => [
    path('M5 10V6c0-1.7 1.3-3 3-3h6l5 5v2M14 3v3.5c0 .8.7 1.5 1.5 1.5H19M5 19c0 1.2 1.3 2 3 2h8c1.7 0 3-.8 3-2'),
    rect(2.5, 10, 19, 9, R(2, p, 4.5)),
    path('M5.5 16.5v-4h1.2c1.9 0 1.9 2.5 0 2.5H5.5'),
    path('M10.5 12.5h.7c2.7 0 2.7 4 0 4h-.7z'),
    path('M18.5 12.5h-3v4M15.5 14.5h2.3'),
  ],
  'csv-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    rect(8, 11, 8, 7, R(1, p, 3.5)),
    path('M8 14.5L16 14.5'),
    path('M12 11L12 18'),
  ],
  'audio-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    round(10.5, 16.5, 2, p),
    path('M12.5 16.5V11c.5 1.7 3 1.5 3 4'),
  ],
  'video-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    poly(
      [
        [10, 11],
        [15.5, 14.5],
        [10, 18],
      ],
      [1, 1, 1],
      p,
    ),
  ],
  'image-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    round(10, 12, 1.5, p),
    path('M7.5 18l3.2-3.2c.4-.4 1-.4 1.4 0l.9.9 1.3-1.3c.4-.4 1-.4 1.4 0l.8.8'),
  ],
  'locked-file': (p) => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    rect(8.5, 13, 7, 5.5, R(1.5, p, 2.75)),
    path('M10 13v-1c0-2.7 4-2.7 4 0v1'),
  ],
  'shared-folder': (p) => [
    path('M3 6.5c0-1.1.9-2 2-2h4L11 7h8c1.1 0 2 .9 2 2v8.5c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2z'),
    round(12, 11.5, 2, p),
    path('M8.5 17c0-3.7 7-3.7 7 0'),
  ],
  'folder-tree': () => [
    path('M4 3.5V17h6M4 7h6'),
    path('M10 4.5c0-.6.4-1 1-1h3L15.5 5H20c.6 0 1 .4 1 1v3c0 .6-.4 1-1 1h-9c-.6 0-1-.4-1-1z'),
    path('M10 14.5c0-.6.4-1 1-1h3L15.5 15H20c.6 0 1 .4 1 1v4c0 .6-.4 1-1 1h-9c-.6 0-1-.4-1-1z'),
  ],
  'file-search': (p) => [
    path('M18.5 8L18.5 8L13.5 3L7.5 3C5.8 3 4.5 4.3 4.5 6L4.5 18C4.5 19.7 5.8 21 7.5 21L10 21'),
    path('M13.5 3L13.5 6.5C13.5 7.3 14.2 8 15 8L18.5 8'),
    round(14.5, 15, 3.5, p),
    path('M17 17.5L20 20.5'),
  ],
  'file-warning': () => [
    path('M14 3H8C6.3 3 5 4.3 5 6v12c0 1.7 1.3 3 3 3h8c1.7 0 3-1.3 3-3V8z'),
    path('M14 3v3.5c0 .8.7 1.5 1.5 1.5H19'),
    path('M12 10.5L12 14.5'),
    dot(12, 17.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pdf-file': P(5, ['lift'], lift(ALL, [12, 21], 1)),
  'csv-file': P(5, ['pop'], pop([2, 3, 4], [12, 14.5], 0.12)),
  'audio-file': P(4, ['bounce'], lift([2, 3], [12, 14.75], 1)),
  'video-file': P(3, ['pop'], pop(2, [12, 14.5], 0.2)),
  'image-file': P(4, ['rattle'], lift(2, [10, 12], 0.9)),
  'locked-file': P(4, ['rattle'], rattle([2, 3], [12, 15], 0.9)),
  'shared-folder': P(3, ['pop'], pop([1, 2], [12, 14], 0.12)),
  'folder-tree': P(3, ['stagger'], ...stagger([1, 2], { x: 1, y: 0 })),
  'file-search': P(4, ['swing'], swing([2, 3], [14.5, 15], 15)),
  'file-warning': P(4, ['rattle'], rattle([2, 3], [12, 14], 0.9)),
}
