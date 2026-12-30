import type { PoseSpec } from './poses/dsl.ts'
import { POSES } from './poses/table.ts'
import type { Recipe } from './recipe-kit.ts'
import { RECIPES } from './recipes.ts'

/** What a batch file in batches/<category>/ exports. */
export interface Batch {
  readonly recipes: Record<string, Recipe>
  readonly poses: Record<string, PoseSpec>
  /** extra search words per vector */
  readonly tags?: Record<string, string>
}

/** Add a batch's recipes and poses to the tables. A name already there is left as it is. */
export function registerBatch(batch: object): void {
  const { recipes = {}, poses = {} } = batch as Partial<Batch>
  for (const [name, recipe] of Object.entries(recipes)) if (!Object.hasOwn(RECIPES, name)) RECIPES[name] = recipe
  for (const [name, pose] of Object.entries(poses)) if (!Object.hasOwn(POSES, name)) POSES[name] = pose
}
