// The naming rules as code, so the tools, the save endpoint and the check all agree (NAMING.md explains them).

/** Lower-case words joined by single hyphens, starting with a letter: `bell`, `file-plus`, `usb-c-cable`. */
export const NAME_PATTERN = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/
export const NAME_MAX_LENGTH = 40
export const NAME_MAX_WORDS = 4

/** Words that say what the file is or how it is drawn, not what it shows. */
export const BANNED_WORDS: readonly string[] = [
  'icon',
  'svg',
  'vector',
  'glyph',
  'outline',
  'outlined',
  'filled',
  'solid',
  'thin',
  'bold',
  'new',
  'copy2',
  'v2',
]

/** What is wrong with a vector name on its own (collisions with other names are the set check's job). */
export function nameProblems(name: string): string[] {
  const problems: string[] = []
  if (!NAME_PATTERN.test(name)) return ['must be lower-case words joined by single hyphens, starting with a letter']
  if (name.length > NAME_MAX_LENGTH) problems.push(`is longer than ${NAME_MAX_LENGTH} characters`)
  const words = name.split('-')
  if (words.length > NAME_MAX_WORDS) problems.push(`has more than ${NAME_MAX_WORDS} words`)
  const banned = words.filter((w) => BANNED_WORDS.includes(w))
  if (banned.length) problems.push(`uses ${banned.join(', ')}: name what it shows, not the file or its style`)
  return problems
}
