// The module the Vite plugin (./vite) generates.
declare module 'virtual:autosvg/set' {
  import type { SetIndex } from './registry.ts'

  export function index(): Promise<SetIndex>
  /** which pack holds a vector */
  export function packOf(name: string): number | undefined
  /** a pack: vector name -> saved file */
  export function loadPack(at: number): Promise<Record<string, string>>
  /** the batch modules that draw the vectors of a pack */
  export function loadRecipePack(at: number): Promise<readonly object[]>
}
