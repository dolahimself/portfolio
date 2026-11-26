const MAX_LINE_CHARS = 12

/**
 * Split a chart label into short lines.
 * An explicit "\n" always wins; otherwise wrap at spaces, and break long words after "/".
 */
export function wrapLabel(label: string, max = MAX_LINE_CHARS): string[] {
  if (label.includes('\n')) return label.split('\n').map((l) => l.trim())

  // Tokens remember whether they were preceded by a space.
  const tokens: { text: string; space: boolean }[] = []
  for (const [w, word] of label.split(' ').entries()) {
    const parts = word.length > max && word.includes('/') ? word.split(/(?<=\/)/) : [word]
    parts.forEach((text, p) => tokens.push({ text, space: w > 0 && p === 0 }))
  }

  const lines: string[] = []
  let line = ''
  for (const { text, space } of tokens) {
    const next = line ? line + (space ? ' ' : '') + text : text
    if (line && next.length > max) {
      lines.push(line)
      line = text
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}
