import { seoPages, seoPosts } from '../seo';
import Logo from './Logo';

const Footer = () => (
  <footer className="wrap foot">
    <div className="foot-row">
      <Logo />
      <span>Business automation agency, Manchester, UK</span>
      <a href="mailto:hello@wrkmatic.com">hello@wrkmatic.com</a>
      <a href="/services">All services</a>
      {seoPosts.length > 0 ? <a href="/blog">Blog</a> : null}
      <a href="/contact">Contact</a>
    </div>

    {/* Every page the SEO team published, linked from every page, so Google can reach them. */}
    {seoPages.length > 0 ? (
      <nav className="foot-all" aria-label="More from Wrkmatic">
        {seoPages.map((p) => <a key={p.path} href={p.path}>{p.title}</a>)}
      </nav>
    ) : null}

    <p className="foot-legal">© {new Date().getFullYear()} Wrkmatic. All rights reserved.</p>
  </footer>
);

export default Footer;
