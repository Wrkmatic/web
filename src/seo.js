import published from './seo-index.json'

/**
 * The SEO team's approved changes, as this build read them
 * (scripts/seo-published.mjs). The server render and the browser read the
 * same list, so the HTML Google gets and the page a visitor sees match.
 * The articles' own words are not in it: see bodyOf.
 */

// Headings approved for the site before its December 2026 redesign, which the
// design replaced. A heading approved since then is a different one, and wins.
const REPLACED = {
  '/': "Business automation agency: stop paying for software that doesn't fit.",
}

/** The page's main heading: the approved one, or the page's own. */
export function headingFor(path, own) {
  const approved = published.fixes[path]?.h1
  return approved && approved !== REPLACED[path] ? approved : own
}

export const seoPages = published.pages
export const seoPosts = published.posts

const byPath = new Map([...seoPages, ...seoPosts].map((a) => [a.path, a]))
/** What to read next: the closest pages and posts (scripts/seo-published.mjs picks them). */
export const relatedTo = (path) => (published.related?.[path] ?? []).map((p) => byPath.get(p)).filter(Boolean)

let bodies = null
/** The pre-render hands over every article's words (src/entry-server.jsx). */
export function setBodies(map) {
  bodies = map
}

/**
 * An article's words. The browser takes them from the page it was sent, so a
 * visitor downloads the one article they opened and not all of them.
 */
export function bodyOf(path) {
  if (bodies) return bodies[path] ?? ''
  return typeof document === 'undefined' ? '' : (document.querySelector(`[data-article="${path}"]`)?.innerHTML ?? '')
}

/** The page the preview fills in: the markers the app swaps for a proposed page or post. */
export const PREVIEW_ARTICLE = {
  slug: 'seo-preview',
  path: '/seo-preview',
  title: 'SEO_PREVIEW_TITLE',
  description: 'SEO_PREVIEW_DESCRIPTION',
}
export const PREVIEW_BODY = '<p>SEO_PREVIEW_BODY</p>'
