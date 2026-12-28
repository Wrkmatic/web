import PageHead from '../components/PageHead';

const NotFoundPage = () => (
  <main id="content" tabIndex={-1}>
    <PageHead title="This page doesn’t exist.">
      It may have moved. Try <a className="crumb" href="/services">our services</a>, <a className="crumb" href="/blog">the
      blog</a> or <a className="crumb" href="/">the home page</a>.
    </PageHead>
  </main>
);

export default NotFoundPage;
