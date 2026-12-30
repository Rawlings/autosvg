// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'tooth-whitening-strip': 'health',
  'sonic-brush-head': 'health',
  'travel-toothbrush-case': 'health',
  'kids-toothbrush': 'health',
  'disclosing-tablet': 'health',
}

export const recipes: Record<string, Recipe> = {
  'tooth-whitening-strip': (p) => [
    path(
      'M4.6 9C4.5 8.6 4.5 8.3 4.5 8C4.5 5.5 5.5 3 7.8 3C9.7 3 10.7 4.8 12 4.8S14.3 3 16.2 3C18.5 3 19.5 5.5 19.5 8C19.5 8.3 19.5 8.6 19.4 9',
    ),
    rect(2.5, 9, 19, 5, R(2.5, p, 2.5)),
    path('M6.3 14C7 17 7.3 21.5 9 21.5C10.8 21.5 10.2 17 12 17S13.2 21.5 15 21.5C16.7 21.5 17 17 17.7 14'),
  ],
  'sonic-brush-head': (p) => [
    rect(9, 2.5, 6, 9.5, R(2.5, p, 3)),
    path('M15 5L18.5 5M15 7.2L18.5 7.2M15 9.5L18.5 9.5'),
    path('M11 12C11 13.5 10 14.5 10 16.5L10 21.5L14 21.5L14 16.5C14 14.5 13 13.5 13 12'),
    path('M6 4.5C4.8 6 4.8 8 6 9.5'),
  ],
  'travel-toothbrush-case': (p) => [
    path('M4 11.5L11 11.5L11 19C11 20.5 10 21.5 8.5 21.5L6.5 21.5C5 21.5 4 20.5 4 19Z'),
    path('M7.5 11.5L7.5 9.5'),
    rect(6, 2.5, 3, 7, R(1.5, p, 1.5)),
    path('M9 3.5L13 3.5M9 6L13 6M9 8.5L13 8.5'),
    path('M14.5 21.5L14.5 16C14.5 13 20 13 20 16L20 21.5Z'),
  ],
  'kids-toothbrush': () => [
    path(
      'M3.5 11.5L9 11.5C10.5 11.5 11 12.5 12 12.5S14 10 16 10S18 11.5 19 11.5S21.5 11.5 21.5 14S20 16.5 19 16.5S18 18 16 18S13 15.5 12 15.5S10.5 16.5 9 16.5L3.5 16.5C2 16.5 2 12 3.5 12Z',
    ),
    path('M3.5 11.5L3.5 6.5'),
    path('M6 11.5L6 6.5'),
    path('M8.5 11.5L8.5 6.5'),
  ],
  'disclosing-tablet': () => [
    path(
      'M9 5C7.8 5 7.2 3 5.5 3C3.8 3 3 4.8 3 6.5C3 8.8 4.2 9.8 4.5 12C5 14.5 5 17 6.5 17C8 17 7.5 13 9 13S10 17 11.5 17C13 17 13 14.5 13.5 12C13.8 9.8 15 8.8 15 6.5C15 4.8 14.2 3 12.5 3C10.8 3 10.2 5 9 5Z',
    ),
    path('M12.5 17C12.5 15.5 14.5 14.5 17 14.5S21.5 15.5 21.5 17S19.5 19.5 17 19.5S12.5 18.5 12.5 17Z'),
    path('M12.5 17L12.5 19C12.5 20.5 14.5 21.5 17 21.5S21.5 20.5 21.5 19L21.5 17'),
    dot(6.5, 7.5),
    dot(10, 9.5),
    dot(7, 11),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'tooth-whitening-strip': P(3, ['press'], press(1, [12, 11.5], 1)),
  'sonic-brush-head': P(4, ['rattle'], rattle([0, 1, 2], [13.75, 12], 0.8)),
  'travel-toothbrush-case': P(5, ['lift'], lift([1, 2, 3], [9.5, 11.5], 1.2)),
  'kids-toothbrush': P(4, ['rattle'], rattle(ALL, [11.94, 12.25], 1)),
  'disclosing-tablet': P(6, ['pop'], pop([1, 2], [17, 18], 0.12)),
}
