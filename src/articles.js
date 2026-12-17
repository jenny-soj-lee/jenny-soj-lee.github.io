// Loads the write-ups in src/articles/ and turns them into the blocks the
// project and experience pages render.
//
// To write one: drop a .md file in src/articles/ and point an entry in
// content.js at it with  article: article('file-name')  (no .md needed).
// Nothing else to register — new files are picked up automatically.
//
// The format is a small slice of Markdown:
//
//   Plain text is a paragraph. Wrap lines wherever you like; a paragraph
//   ends at a blank line, so line breaks inside one don't show up on the page.
//
//   ## A section heading
//   - a bullet            (consecutive dashes become one list)
//   > a pulled-out line   (shows with an accent bar beside it)
//
//   @video https://www.youtube.com/watch?v=ID | optional caption
//
// The @video line embeds a YouTube player. Any of the usual link shapes work
// (watch?v=, youtu.be/, /embed/, /shorts/), or the bare id on its own.
//
// A line starting with // is a note to yourself and never reaches the page.

const files = import.meta.glob('./articles/*.md', { query: '?raw', import: 'default', eager: true })

// './articles/cornell-ta.md' -> 'cornell-ta'
const byName = Object.fromEntries(
  Object.entries(files).map(([path, text]) => [
    path.replace('./articles/', '').replace(/\.md$/, ''),
    parse(text),
  ])
)

/** The 11-character video id out of any usual YouTube link, or null. */
export function youtubeId(input) {
  const text = String(input ?? '').trim()
  const bare = /^[\w-]{11}$/
  if (bare.test(text)) return text

  const patterns = [
    /[?&]v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /\/embed\/([\w-]{11})/,
    /\/shorts\/([\w-]{11})/,
  ]

  for (const re of patterns) {
    const found = text.match(re)
    if (found) return found[1]
  }

  return null
}

export function parse(markdown) {
  const blocks = []
  let paragraph = []
  let list = null

  // A finished run of plain lines becomes one paragraph.
  const flushParagraph = () => {
    if (paragraph.length) blocks.push(paragraph.join(' '))
    paragraph = []
  }

  const flushList = () => {
    if (list?.length) blocks.push({ list })
    list = null
  }

  for (const raw of String(markdown ?? '').split('\n')) {
    const line = raw.trim()

    if (!line || line.startsWith('//')) {
      flushParagraph()
      flushList()
      continue
    }

    if (line.startsWith('#')) {
      flushParagraph()
      flushList()
      blocks.push({ heading: line.replace(/^#+\s*/, '') })
      continue
    }

    if (line.startsWith('@video')) {
      flushParagraph()
      flushList()
      const [source, ...rest] = line.replace(/^@video\s*/, '').split('|')
      const id = youtubeId(source)
      if (id) blocks.push({ video: id, caption: rest.join('|').trim() || undefined })
      else console.warn(`Could not find a YouTube id in: ${line}`)
      continue
    }

    if (line.startsWith('>')) {
      flushParagraph()
      flushList()
      blocks.push({ quote: line.replace(/^>\s*/, '') })
      continue
    }

    if (/^[-*]\s/.test(line)) {
      flushParagraph()
      list = list ?? []
      list.push(line.replace(/^[-*]\s*/, ''))
      continue
    }

    flushList()
    paragraph.push(line)
  }

  flushParagraph()
  flushList()
  return blocks
}

/** Blocks for the named file in src/articles/, or [] if there is no such file. */
export function article(name) {
  const blocks = byName[name]

  if (!blocks) {
    console.warn(`No article named "${name}" in src/articles/. Expected src/articles/${name}.md`)
    return []
  }

  return blocks
}
