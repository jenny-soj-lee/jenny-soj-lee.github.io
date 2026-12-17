// URL slugs for the project detail pages (/projects/<slug>).
// A project can set its own `slug:` in content.js to pin the URL; otherwise one
// is derived from its name. Two projects that slugify the same get a -2, -3
// suffix so each still has its own URL.

export function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function withSlugs(items, baseFor) {
  const seen = new Map()

  return items.map((item) => {
    const base = item.slug || slugify(baseFor(item)) || 'item'
    const count = (seen.get(base) ?? 0) + 1
    seen.set(base, count)
    return { ...item, slug: count === 1 ? base : `${base}-${count}` }
  })
}

export const projectsWithSlugs = (projects) => withSlugs(projects, (p) => p.name)
