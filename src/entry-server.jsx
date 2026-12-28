import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'

import { AppRoutes } from './App.jsx'
import { PREVIEW_ARTICLE, PREVIEW_BODY, setBodies } from './seo'
import published from './seo-published.json'

setBodies({
  ...Object.fromEntries([...published.pages, ...published.posts].map((a) => [a.path, a.bodyHtml])),
  [PREVIEW_ARTICLE.path]: PREVIEW_BODY,
})

/** One page as HTML, for the build to write out (scripts/prerender.mjs). */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}
