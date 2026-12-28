import { seoPages } from './seo'

// Every service page the SEO team publishes, under the first group its address fits, so a
// new one is linked from the footer and the Services page without anyone adding it.
const GROUPS = [
  ['By industry', /^\/automation-for-/],
  ['In Manchester', /-manchester$/],
  ['By tool', /n8n|zapier|hubspot|gohighlevel/],
  ['By job', /./],
]
const groupOf = (path) => GROUPS.findIndex(([, fits]) => fits.test(path))

export const serviceGroups = [3, 0, 2, 1]
  .map((g) => ({ name: GROUPS[g][0], pages: seoPages.filter((p) => groupOf(p.path) === g) }))
  .filter((g) => g.pages.length > 0)

/** "AI agents for business: built for UK firms" → "AI agents for business" */
export const shortName = (page) => page.title.split(':')[0]
