import EndCard from '../components/EndCard';
import PageHead from '../components/PageHead';
import { headingFor, seoPosts } from '../seo';

/** Every post the SEO team has published, newest first. Only built once there is one. */
const BlogPage = () => (
  <main id="content" tabIndex={-1}>
    <PageHead title={headingFor('/blog', 'Notes on automating a business.')}>
      What we learn building CRMs, AI workflows and integrations for real teams.
    </PageHead>
    <ul className="wrap posts">
      {seoPosts.map((post) => (
        <li key={post.slug}>
          <a className="glass" href={post.path}>
            <h2>{post.title}</h2>
            <p>{post.description}</p>
          </a>
        </li>
      ))}
    </ul>
    <EndCard title="What does your team still do by hand?">
      Tell us in a 30 to 45 minute call, and we’ll tell you how we’d automate it.
    </EndCard>
  </main>
);

export default BlogPage;
