import { useEffect, useRef, useState } from 'react';
import PageHead from '../components/PageHead';
import { headingFor } from '../seo';

const CALENDLY_URL = 'https://calendly.com/wrkmatic';
const CALENDLY_SCRIPT = 'https://assets.calendly.com/assets/external/widget.js';
const CALENDLY_STYLE = 'https://assets.calendly.com/assets/external/widget.css';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mlgawypr';

const STEPS = [
  {
    id:      'step-1',
    heading: 'You tell us about your business.',
    body:    "Where things are working, where they aren't, and what you're trying to fix or build.",
  },
  {
    id:      'step-2',
    heading: 'We ask the right questions.',
    body:    'We dig into your processes, your tools and your goals so we actually understand what you need before we suggest anything.',
  },
  {
    id:      'step-3',
    heading: 'You leave with clarity.',
    body:    "Whether we work together or not, you'll finish the call knowing exactly what needs to change and how to approach it.",
  },
];

const ContactPage = () => {
  const calendlyRef = useRef(null);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  useEffect(() => {
    const init = () => {
      if (!window.Calendly || !calendlyRef.current) return;
      calendlyRef.current.innerHTML = '';
      window.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: calendlyRef.current,
      });
    };

    if (!document.querySelector(`link[href="${CALENDLY_STYLE}"]`)) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = CALENDLY_STYLE;
      document.head.appendChild(css);
    }

    if (window.Calendly) { init(); return undefined; }

    let script = document.querySelector(`script[src="${CALENDLY_SCRIPT}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = CALENDLY_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', init);
    return () => script.removeEventListener('load', init);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: 'submitting', message: '' });
    try {
      const formData = new FormData(form);
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus({ state: 'success', message: "Thanks. We'll be in touch within one business day." });
        form.reset();
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus({
          state: 'error',
          message: data?.errors?.[0]?.message || 'Something went wrong. Please email hello@wrkmatic.com.',
        });
      }
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please email hello@wrkmatic.com.' });
    }
  };

  return (
    <main id="content" tabIndex={-1}>
      <PageHead title={headingFor('/contact', 'Get in touch.')}>
        Two ways to start: book a call or send a message. Either way, no pitch, no pressure.
      </PageHead>

      <section className="wrap talk">
        <div className="glass talk-card">
          <h2>Pick a time.</h2>
          <p>
            Calls run 30 to 45 minutes. We’ll ask about your business, and you’ll leave with a clear sense of what to do
            next.
          </p>
          <div ref={calendlyRef} className="calendly" aria-label="Book a call with Wrkmatic" />
          <p className="small">
            Calendar not loading? <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Open the booking page</a>
          </p>
        </div>

        <div className="glass talk-card">
          <h2>Drop us a line.</h2>
          <p>Prefer writing? Tell us what you’re trying to fix or build and we’ll reply within one business day.</p>
          <form className="form" onSubmit={handleSubmit} aria-label="Contact form">
            <label htmlFor="full-name">Your name</label>
            <input id="full-name" name="name" type="text" autoComplete="name" required />
            <label htmlFor="email-address">Email</label>
            <input id="email-address" name="email" type="email" autoComplete="email" required />
            <label htmlFor="company-name">Company <span>(optional)</span></label>
            <input id="company-name" name="company" type="text" autoComplete="organization" />
            <label htmlFor="project-details">What are you trying to fix or build?</label>
            <textarea id="project-details" name="message" rows={6} required />
            <button type="submit" className="btn" disabled={status.state === 'submitting'}>
              {status.state === 'submitting' ? 'Sending…' : 'Send message'}
            </button>
            {status.message ? (
              <p className={`form-note ${status.state}`} role={status.state === 'error' ? 'alert' : 'status'}>{status.message}</p>
            ) : null}
          </form>
        </div>
      </section>

      <section className="wrap sec expect">
        <h2>What to expect on the call.</h2>
        <ol>
          {STEPS.map(({ id, heading, body }) => (
            <li key={id}>
              <h3>{heading}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <dl className="glass facts">
          <div><dt>Email</dt><dd><a href="mailto:hello@wrkmatic.com">hello@wrkmatic.com</a></dd></div>
          <div><dt>Based in</dt><dd>Manchester, UK, working across the UK and the US.</dd></div>
          <div><dt>Response time</dt><dd>Within one business day.</dd></div>
        </dl>
      </section>
    </main>
  );
};

export default ContactPage;
