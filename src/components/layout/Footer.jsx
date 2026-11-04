import { Link } from 'react-router-dom';

import { seoPages, seoPosts } from '../../seo';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Demos',    to: '/demos'    },
  { label: 'Contact',  to: '/contact'  },
];

const Footer = () => (
  <footer className="footer" role="contentinfo">
    <div className="container">
      <div className="footer__grid">

        {/* Brand */}
        <div>
          <Link to="/" className="footer__logo" aria-label="Wrkmatic — home">
            <img
              src={`${import.meta.env.BASE_URL}wrkmatic-logo-light.png`}
              alt="Wrkmatic"
              title="Wrkmatic"
              className="footer__logo-img"
            />
          </Link>
          <p className="footer__tagline">
            Built for your business. Not someone else's.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="footer__col-heading">Navigation</p>
          <ul className="footer__links">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="footer__link">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="footer__col-heading">Contact</p>
          <p className="footer__contact-row">
            <a href="mailto:hello@wrkmatic.com">hello@wrkmatic.com</a>
          </p>
          <p className="footer__contact-row">Manchester, UK</p>
        </div>

      </div>

      {/* Every page the SEO team published, linked from every page, so Google can reach them. */}
      {seoPages.length > 0 || seoPosts.length > 0 ? (
        <nav className="footer__explore" aria-label="More from Wrkmatic">
          {seoPages.map((p) => (
            <Link key={p.path} to={p.path} className="footer__link">{p.title}</Link>
          ))}
          {seoPosts.length > 0 ? <Link to="/blog" className="footer__link">Blog</Link> : null}
        </nav>
      ) : null}

      {/* Legal bar */}
      <p className="footer__legal">
        © {new Date().getFullYear()} Wrkmatic. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
