import { useEffect, useState } from 'react';

import EndCard, { BookButton } from '../components/EndCard';
import PageHead from '../components/PageHead';
import { bodyOf, headingFor, relatedTo } from '../seo';

/**
 * A page or post the SEO team wrote and Victor approved. Its words were
 * turned into HTML at build by an escape-first renderer
 * (scripts/seo-published.mjs), so no raw HTML from the database gets through.
 */
const SeoPage = ({ article, kind = 'page' }) => {
  const related = relatedTo(article.path);
  const [body, setBody] = useState(() => bodyOf(article.path));

  // Only while developing, where pages are not pre-rendered.
  useEffect(() => {
    if (!import.meta.env.DEV || body) return;
    import('../seo-published.json').then(({ default: all }) =>
      setBody([...all.pages, ...all.posts].find((a) => a.path === article.path)?.bodyHtml ?? ''),
    );
  }, [article.path, body]);

  return (
    <main id="content" tabIndex={-1}>
      <PageHead title={headingFor(article.path, article.title)} eyebrow={kind === 'post' ? <a className="crumb" href="/blog">Blog</a> : null}>
        {article.description}
      </PageHead>
      <div className="wrap read">
        <article className="prose" data-article={article.path} dangerouslySetInnerHTML={{ __html: body }} />
        <aside>
          <div className="glass aside-card">
            <p>Rather talk it through?</p>
            <BookButton />
          </div>
        </aside>
      </div>
      {related.length > 0 ? (
        <nav className="wrap next" aria-labelledby="next">
          <h2 id="next">Read next</h2>
          <ul className="posts">
            {related.map((a) => (
              <li key={a.path}><a className="glass" href={a.path}><h3>{a.title}</h3><p>{a.description}</p></a></li>
            ))}
          </ul>
        </nav>
      ) : null}
      <EndCard title="Want this built for your business?">
        Tell us what takes up your team’s time. On the first call we work out what to build, and what it would save.
      </EndCard>
    </main>
  );
};

export default SeoPage;
