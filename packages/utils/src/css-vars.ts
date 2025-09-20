import chroma from 'chroma-js'

import { isServer } from './is-server'

/**
 * Template literal tag function to convert CSS custom properties to hex colors.
 * Usage: hex`--color-blue-500`
 */
export function hex(strings: TemplateStringsArray): string {
  if (isServer()) return ''
  const cssVar = strings[0]
  if (!cssVar) return ''
  const styles = getComputedStyle(document.documentElement)
  return chroma(styles.getPropertyValue(cssVar)).hex()
}
