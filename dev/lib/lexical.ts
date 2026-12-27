type Inline = ReturnType<typeof text>
type Child = Inline | ReturnType<typeof p> | ReturnType<typeof h> | ReturnType<typeof quote> | ReturnType<typeof ul>

const BLOCK = { direction: null, format: '' as const, indent: 0, version: 1 }

const text = (value: string, format = 0) => ({
  type: 'text' as const,
  detail: 0,
  format,
  mode: 'normal' as const,
  style: '',
  text: value,
  version: 1,
})

export const bold = (value: string): Inline => text(value, 1)
export const italic = (value: string): Inline => text(value, 2)

const inline = (parts: (Inline | string)[]): Inline[] =>
  parts.map((part) => (typeof part === 'string' ? text(part) : part))

export const p = (...parts: (Inline | string)[]): Child => ({
  type: 'paragraph' as const,
  children: inline(parts),
  textFormat: 0,
  textStyle: '',
  ...BLOCK,
})

export const h = (tag: 'h2' | 'h3', ...parts: (Inline | string)[]): Child => ({
  type: 'heading' as const,
  children: inline(parts),
  tag,
  ...BLOCK,
})

export const quote = (...parts: (Inline | string)[]): Child => ({
  type: 'quote' as const,
  children: inline(parts),
  ...BLOCK,
})

export const ul = (items: string[]): Child => ({
  type: 'list' as const,
  children: items.map((item, index) => ({
    type: 'listitem' as const,
    children: [text(item)],
    value: index + 1,
    ...BLOCK,
  })),
  listType: 'bullet' as const,
  start: 1,
  tag: 'ul' as const,
  ...BLOCK,
})

export const richText = (...children: (Child | string)[]) => ({
  root: {
    type: 'root' as const,
    children: children.map((child) => (typeof child === 'string' ? p(child) : child)),
    ...BLOCK,
  },
})
