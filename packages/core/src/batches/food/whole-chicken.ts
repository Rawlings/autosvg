// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'whole-chicken': 'food',
  'ground-meat': 'food',
  'sausage-string': 'food',
  'crab-claw': 'food',
}

export const recipes: Record<string, Recipe> = {
  'whole-chicken': () => [
    path('M4 18C2.5 12 6.5 7 12 7S21.5 12 20 18Z'),
    path('M7.5 18C6.5 14 8.5 11 11 9.5L13 6.5C12 5 13.5 3 15 4C16 2.5 18.5 4 17.5 5.5L15 9C16 12 14 16 10.5 18'),
    path('M2.5 21L21.5 21'),
  ],
  'ground-meat': () => [
    path('M3 13L21 13L19 18.5A2 2 0 0 1 17 20L7 20A2 2 0 0 1 5 18.5Z'),
    path('M4.5 13C5 6.5 9 4 12 4S19 6.5 19.5 13'),
    path('M8 10.5C9.5 8.5 11 11.5 12.5 9.5S15 8.5 16 9.5'),
    path('M10 7.5C11 6.5 12.5 7.5 13.5 7'),
  ],
  'sausage-string': (p) => [
    rect(2.5, 9, 5, 12, R(2.5, p, 2.5)),
    rect(9.5, 9, 5, 12, R(2.5, p, 2.5)),
    rect(16.5, 9, 5, 12, R(2.5, p, 2.5)),
    path('M5 9C5 2 12 2 12 9'),
    path('M12 9C12 2 19 2 19 9'),
  ],
  'crab-claw': () => [
    path(
      'M5.5 17C2.5 11 7 3.5 20.5 3.5C19.5 7 15.5 8 12.5 11.5C15.5 10 18.5 10.5 20.5 12.5C18.5 17 14 19 9.5 18L8 21.5L4 21.5Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'whole-chicken': P(3, ['wobble'], swing(ALL, [12, 21], 5)),
  'ground-meat': P(4, ['press'], press(ALL, [12, 20], 1)),
  'sausage-string': P(5, ['swing'], swing(ALL, [12, 3.75], 5)),
  'crab-claw': P(1, ['press'], swing(0, [4, 21.5], 6)),
}
