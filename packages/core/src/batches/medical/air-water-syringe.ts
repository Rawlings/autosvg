// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'air-water-syringe': 'medical',
  'sealant-tooth': 'medical',
  'milk-tooth': 'medical',
  'tooth-fairy-pouch': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'air-water-syringe': () => [
    path('M10 5H19C20.5 5 21.5 6.3 21.2 7.8L18.5 21H14L14.8 11H10z'),
    path('M13.5 5L13.5 2.5'),
    path('M10 8H7.5C5 8 3.8 10 3.5 13'),
    path('M3 16L2.5 19'),
    path('M5.5 15.5L7 18'),
  ],
  'sealant-tooth': () => [
    path(
      'M12 8.5C10.8 8.5 9.8 7.5 8.3 7.5C6.3 7.5 5.5 9 5.5 11C5.5 13 6.8 14 7.2 16C7.8 18.5 7.8 21.5 9.3 21.5C10.8 21.5 10.5 17.5 12 17.5S13.2 21.5 14.7 21.5C16.2 21.5 16.2 18.5 16.8 16C17.2 14 18.5 13 18.5 11C18.5 9 17.7 7.5 15.7 7.5C14.2 7.5 13.2 8.5 12 8.5z',
    ),
    path('M2.5 9C2.5 2 9.5 2.5 12 4C14.5 2.5 21.5 2 21.5 9'),
  ],
  'milk-tooth': () => [
    path(
      'M12 5C10.5 5 9 3.5 7 3.5C4.5 3.5 3.5 6 3.5 9C3.5 12.5 5.5 14 6.5 16C7.3 18 7.2 20.5 9 20.5C10.8 20.5 10.5 17.5 12 17.5S13.2 20.5 15 20.5C16.8 20.5 16.7 18 17.5 16C18.5 14 20.5 12.5 20.5 9C20.5 6 19.5 3.5 17 3.5C15 3.5 13.5 5 12 5z',
    ),
    dot(8.5, 10),
    dot(15.5, 10),
    path('M9.5 12.5C10.5 14 13.5 14 14.5 12.5'),
  ],
  'tooth-fairy-pouch': () => [
    path('M9 7C6 9.5 3.5 13 3.5 16C3.5 19.5 6 21.5 12 21.5S20.5 19.5 20.5 16C20.5 13 18 9.5 15 7'),
    path('M9 7L15 7'),
    path('M9 7L7.5 3.5C9.5 2.5 10.5 4 12 4S14.5 2.5 16.5 3.5L15 7'),
    path(
      'M12 12.5C11.3 12.5 10.8 12 10 12C9 12 8.7 13 8.9 14C9.2 15.5 9.8 18 10.6 18C11.4 18 11.3 16 12 16S12.6 18 13.4 18C14.2 18 14.8 15.5 15.1 14C15.3 13 15 12 14 12C13.2 12 12.7 12.5 12 12.5z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'air-water-syringe': P(5, ['drip'], lift([3, 4], [4.75, 17.25], 1)),
  'sealant-tooth': P(2, ['lift'], lift(1, [12, 9], 1)),
  'milk-tooth': P(4, ['bounce'], lift(ALL, [12, 20.5], 1)),
  'tooth-fairy-pouch': P(4, ['swing'], swing(ALL, [12, 3.16], 6)),
}
