import { useEffect, useState } from 'react'
import { ADMISSIONS_OPEN, batchLine } from '../config/site.js'

// The finished pages are made once, so they carry the line that never goes out of date.
// The visitor's browser then shows the next batch if it is still ahead.
export function useBatchLine() {
  const [line, setLine] = useState(ADMISSIONS_OPEN)
  useEffect(() => setLine(batchLine()), [])
  return line
}
