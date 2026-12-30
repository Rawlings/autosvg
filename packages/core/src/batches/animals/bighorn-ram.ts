// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bighorn-ram': 'animals',
  tapir: 'animals',
  mammoth: 'animals',
  chipmunk: 'animals',
  'prairie-dog': 'animals',
}

export const recipes: Record<string, Recipe> = {
  'bighorn-ram': () => [
    path(
      'M10 8C8 8 6 10.5 4.5 13L2.5 16C2.5 17.5 4 18.5 5.5 18.5L8.5 17.5C10.5 17.5 11.5 19 11.5 21.5L20.5 21.5C20.5 14.5 18.5 8 11.8 5',
    ),
    path('M12.5 5.5C13 2.5 18 2.5 20 5.5S22 13.5 18.5 15S12.5 14.5 12.5 12S14.5 8.5 16 9.5S17 12 16 12'),
    dot(7.5, 12.5),
    path('M16.02 3.27L15.1 7.01M20.5 8L17.4 9.42'),
  ],
  tapir: () => [
    path(
      'M8.5 7.5C10 6 12 5.5 14 5.5C18.5 5.5 21 8.5 21 12.5L21 18.5L18.5 18.5L18.5 15C17.5 15.5 15.5 15.5 14.5 15L14.5 18.5L12 18.5L12 14C11 14 10 13.5 9.5 12.5L7 12.5C6 12.5 5.5 13 5.5 14L5.5 16L3 16C3 12.5 4 10 5.5 9Z',
    ),
    path('M6.7 8.4L6 5.5C7.5 5.5 9 6 8.77 7.24'),
    dot(8, 10.5),
    path('M12.5 5.7C13.5 8.2 13.5 11.7 12 14M17.5 6.3C16.5 9.3 17.5 12.8 18.5 15'),
  ],
  mammoth: () => [
    path(
      'M8 8C9 5 12 3 15 3.5C19 4 21.5 7.5 21.5 12.5L21.5 20L18 20L18 17L14 17L14 20L10.5 20L10.5 14C9 14 8 13.5 8 12L8 18C8 20 7 21 5.5 21S3 20 3 18.5',
    ),
    path('M10.5 14C10 16.5 8 17.5 5.5 16.5'),
    path('M12.5 8C15 8 15.5 11 14 13'),
    dot(10.5, 8.5),
    path('M16.08 3.72L17 2.5L18 5L20 4.5'),
  ],
  chipmunk: () => [
    path('M10 19.5C5 19.5 3 15.5 3 11.5C3 7.5 5 4.5 8 4.5C10.5 4.5 11.5 6.5 10.5 8'),
    path(
      'M10 19.5C9 13.5 10 9 13.5 8L14.5 4L16.5 7C19 7.5 21 9.5 21.5 11.5C20.5 12.5 19 13 17.5 13C18.5 15.5 18 18 16.5 19.5L18 19.5L18 20L10 20Z',
    ),
    path('M11.5 16C11.5 13 12.5 11 14.5 10M5.5 15C4.7 12.5 5 10 7 8'),
    dot(17, 10.5),
  ],
  'prairie-dog': () => [
    path(
      'M8.5 17L8.5 8.5C7.5 7.5 7.5 5.5 8.5 5C8 3 10 2.5 10.5 4C11.5 3.5 12.5 3.5 13.5 4C14 2.5 16 3 15.5 5C16.5 5.5 16.5 7.5 15.5 8.5L15.5 17',
    ),
    dot(10.5, 7),
    dot(13.5, 7),
    path('M11 9.5L13 9.5L12 10.5Z'),
    path('M10 12L12.5 14M14 12L11.5 14'),
    path('M2.5 21C3.5 18.5 5.5 17 8.5 17C9.7 17 10.5 17.5 12 17.5S14.3 17 15.5 17C18.5 17 20.5 18.5 21.5 21Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bighorn-ram': P(4, ['swing'], swing(ALL, [15, 21], 6)),
  tapir: P(4, ['rattle'], rattle(ALL, [12, 18.5], 0.8)),
  mammoth: P(5, ['swing'], swing(ALL, [15, 20], 5)),
  chipmunk: P(4, ['rattle'], rattle(ALL, [12.25, 20], 0.8)),
  'prairie-dog': P(6, ['lift'], lift([0, 1, 2, 3, 4], [12, 10.06], 2)),
}
