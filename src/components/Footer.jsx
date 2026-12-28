import { seoPages, seoPosts } from '../seo';
import Logo from './Logo';
import ServiceLinks from './ServiceLinks';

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

    {/* Folded for visitors, but in every page's HTML, so Google can reach every service page from anywhere. */}
    {seoPages.length > 0 ? (
      <details className="foot-all">
        <summary>Everything we do</summary>
        <nav aria-label="Everything we do"><ServiceLinks small /></nav>
      </details>
    ) : null}

    <p className="foot-legal">© {new Date().getFullYear()} Wrkmatic. All rights reserved.</p>
  </footer>
);

export default Footer;
