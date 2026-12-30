// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  sailfish: 'animals',
  koi: 'animals',
  piranha: 'animals',
  clownfish: 'animals',
  angelfish: 'animals',
  'moray-eel': 'animals',
  'flying-fish': 'animals',
  nautilus: 'animals',
}

export const recipes: Record<string, Recipe> = {
  sailfish: () => [
    path('M2.5 15.5L8 14C11 13.2 14.5 12.5 18 15L21.5 12V20.5L18 17.5C14 21 9.5 20.5 8 17L2.5 15.5z'),
    path('M9.1 13.72L9.5 3C11 5.5 12.5 4 14 5.5C14 7.5 16 7 17 8.5C16.5 11 18 11.5 18 15'),
    dot(10.5, 16),
  ],
  koi: () => [
    path(
      'M12 3C14.5 3 15.5 5.5 15.5 8C15.5 11.5 14 14.5 12.5 16.5C13.5 18 15 19 17 21C14 21.5 13 20.5 12 19.5C11 20.5 10 21.5 7 21C9 19 10.5 18 11.5 16.5C10 14.5 8.5 11.5 8.5 8C8.5 5.5 9.5 3 12 3z',
    ),
    path('M8.7 10C6 10.5 5 12 5 14.5C7 14.5 8.5 13.5 9.34 12.56'),
    path('M15.3 10C18 10.5 19 12 19 14.5C17 14.5 15.5 13.5 14.66 12.56'),
    path('M15.4 6.5C12 6 11 9 15.12 11.08'),
    dot(11, 6),
  ],
  piranha: () => [
    path(
      'M3 10C5 6.5 8.5 5.5 11 6C14.5 6.5 16 10 18 11.5L21.5 9L21.5 17L18 14.5C16 18 13 20.5 9 20C6 19.5 3.5 18 2.5 16.5L9.5 15L3 10Z',
    ),
    path('M4 10.7L5 13L6.5 12.5L7 14.2L8.5 14L9.5 15Z'),
    dot(9, 10),
    path('M12.84 6.6C14 4.5 15.5 4 17 4C16.5 6 16.5 8 16.3 9.8'),
  ],
  clownfish: () => [
    path(
      'M3 12C3 9 7 6.5 10.5 6.5C14 6.5 16 9 18 10.5C19 8.5 20 8 21.5 8V16C20 16 19 15.5 18 13.5C16 15 14 17.5 10.5 17.5C7 17.5 3 15 3 12z',
    ),
    path('M8.5 6.8C10 9 10 15 8.5 17.2'),
    path('M13.5 7.2C15 9.5 15 14.5 13.5 16.8'),
    dot(6, 11),
  ],
  angelfish: () => [
    path(
      'M4 12C5 10.5 8 9 10 7.5L16 2.5C15 6 15 8 15.5 9.5L18 11L20.5 9L20.5 15L18 13L15.5 14.5C15 16 15 18 16 21.5L10 16.5C8 15 5 13.5 4 12Z',
    ),
    dot(7.5, 12),
    path('M10 7.5C11.8 10 11.8 14 10 16.5'),
  ],
  'moray-eel': () => [
    path('M15 17C16.5 13 14 11 14 8C14 5 11 3.5 8.5 4L3 5.5L8.5 8L3.5 11C6 12 8.5 11.5 9.5 11C9 13 9.5 15 8.5 17'),
    dot(9.5, 6.5),
    path('M2.5 19.5C4.5 17 6.5 17 8.5 17C10 19 13 19 15 17C17.5 17 19.5 18 21.5 21'),
  ],
  'flying-fish': () => [
    path('M3 11C6 8 13 8 17 11L21.5 8.5V15.5L17 12.5C13 15.5 6 14.5 3 11z'),
    path('M8.99 8.76C9 5.5 12 3 18 3C17 7 14.5 9 12.96 9.15'),
    path('M9.93 14.22C9.5 15.5 10.5 16.5 14 17C13.5 15.5 13 14.5 12.55 14.19'),
    dot(6, 10.5),
    path('M3 20.5C4.5 19 6 19 7.5 20.5C9 22 10.5 19 12 20.5C13.5 22 15 19 16.5 20.5C18 22 19.5 20 21 20.5'),
  ],
  nautilus: () => [
    path(
      'M14 21C8 21 3 16.5 3 11.5C3 6.5 7 3 12.5 3C17.5 3 21 6.5 21 11C21 14.5 18.5 17 15.5 17C13 17 11 15 11 12.5C11 10.5 12.5 9 14.5 9C16 9 17 10 17 11.5',
    ),
    path('M14 21L15.5 17'),
    path('M11.5 10.5C9.5 8 8 6 8.5 3.8'),
    path('M11.3 14C8 13.5 5 14.5 4 15.5'),
    path('M11 12C7.5 10.5 5 9 3.7 8.09'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  sailfish: P(3, ['leap'], swing(ALL, [12, 11.75], 6)),
  koi: P(5, ['swim'], swing(ALL, [12, 7], 7)),
  piranha: P(4, ['chomp'], swing(ALL, [12, 13], 6)),
  clownfish: P(4, ['swim'], swing(ALL, [11, 12], 6)),
  angelfish: P(3, ['swim'], swing(ALL, [10, 12], 6)),
  'moray-eel': P(3, ['lunge'], lift([0, 1], [9.24, 10.45], 1)),
  'flying-fish': P(5, ['leap'], lift([0, 1, 2, 3], [12.25, 10], 1)),
  nautilus: P(5, ['drift'], swing(ALL, [12, 12], 8)),
}
