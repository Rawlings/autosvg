// The names in the picked industry (or one of its fields). Its list is fetched when it is picked, never before.
import { type IndustryField, industryById } from '@autosvg/vectors'
import { useEffect, useMemo, useState } from 'react'

const NONE: ReadonlySet<string> = new Set()

export function useIndustry(id: string, field: string) {
  const [loaded, setLoaded] = useState<{ id: string; fields: readonly IndustryField[] }>()
  useEffect(() => {
    const industry = industryById(id)
    if (!industry) return
    let current = true
    industry.load().then(({ fields }) => {
      if (current) setLoaded({ id, fields })
    })
    return () => {
      current = false
    }
  }, [id])

  const known = industryById(id) !== undefined
  const fields = loaded?.id === id ? loaded.fields : undefined
  // null is "no filter"; an industry still on its way shows nothing rather than the whole set
  const within = useMemo(() => {
    if (!known) return null
    if (!fields) return NONE
    const picked = fields.filter((f) => !field || f.id === field)
    return new Set(picked.flatMap((f) => f.names))
  }, [known, fields, field])

  return { fields: fields ?? [], within, loading: known && !fields }
}
