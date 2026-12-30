// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  bratwurst: 'food',
  currywurst: 'food',
  schnitzel: 'food',
  spaetzle: 'food',
}

export const recipes: Record<string, Recipe> = {
  bratwurst: () => [
    path('M4.5 14C2.5 15.5 3 19 5.5 19.5C13.5 21 21.5 13.5 21 6C20.5 3 17 3 16 5C15.5 11 10 15 4.5 14Z'),
    path('M8 15.5L10.5 17.5'),
    path('M11.1 12.81L14.5 15.5'),
    path('M14.29 9.85L17.5 11.5'),
  ],
  currywurst: () => [
    path('M2.5 13L21.5 13L19.5 19.5A2 2 0 0 1 17.6 21L6.4 21A2 2 0 0 1 4.5 19.5Z'),
    path('M4.5 13C4.5 9 10.5 9 10.5 13'),
    path('M10.5 13C10.5 9 16.5 9 16.5 13'),
    path('M16.5 13C16 10.5 17.5 9.5 19.5 10'),
    path('M12.8 10.07L16.5 3.5'),
    path('M5.5 17C7.5 18.5 8.5 15.5 12 17S16.5 15.5 18.5 17'),
  ],
  schnitzel: () => [
    path(
      'M3 11C3.5 9 5 9 5.5 7C7 4.5 9 5.5 11 4.5S15 4.5 16.5 5.5S20 6.5 20.5 9S22.5 13 21 15.5S18 17 16.5 18.5S11.5 20.5 9.5 19S5.5 19 4 17S2.5 13 3 11Z',
    ),
    path('M9 14.5A4 4 0 0 1 17 11.5Z'),
    path('M13 13L13 8.73'),
    dot(7.5, 9.5),
  ],
  spaetzle: () => [
    path('M3 11.5L21 11.5C21 16.5 17 20 12 20S3 16.5 3 11.5Z'),
    path('M5 11.5C4 7.5 8 5 10 7C10 3 17 2.5 17.5 6.5C20 6 21 9 19 11.5'),
    path('M8 9.5C9 8.5 10 10.5 11 9.5'),
    path('M12.5 7.5C13.5 6.5 14.5 8.5 15.5 7.5'),
    path('M13.5 10C14.5 9 15.5 11 16.5 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  bratwurst: P(4, ['rattle'], rattle(ALL, [12.14, 11.65], 1)),
  currywurst: P(6, ['press'], press(4, [14.65, 10.07], 1.5)),
  schnitzel: P(4, ['rattle'], rattle(ALL, [12.18, 12], 1)),
  spaetzle: P(5, ['boil'], rattle([2, 3, 4], [12.25, 8.75], 0.8)),
}
