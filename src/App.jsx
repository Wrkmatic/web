import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Footer from './components/Footer';
import Header from './components/Header';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import SeoPage from './pages/SeoPage';
import ServicesPage from './pages/ServicesPage';
import { startScroll } from './scroll';
import { PREVIEW_ARTICLE, seoPages, seoPosts } from './seo';

import './styles/site.css';

/**
 * The pages without their router: the browser wraps them in one, the
 * pre-render in another. Links are plain ones: every page is already built as
 * its own HTML, so going to it loads that page and nothing else.
 */
export function AppRoutes() {
  useEffect(() => startScroll(), []);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        {/* What the SEO team published (src/seo.js), and the template its preview fills in. */}
        {seoPages.map((p) => (
          <Route key={p.path} path={p.path} element={<SeoPage article={p} />} />
        ))}
        {seoPosts.length > 0 ? <Route path="/blog" element={<BlogPage />} /> : null}
        {seoPosts.map((p) => (
          <Route key={p.path} path={p.path} element={<SeoPage article={p} kind="post" />} />
        ))}
        <Route path="/seo-preview/page" element={<SeoPage article={PREVIEW_ARTICLE} />} />
        <Route path="/seo-preview/post" element={<SeoPage article={PREVIEW_ARTICLE} kind="post" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
