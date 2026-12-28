import { useEffect, useRef } from 'react';

import { BookButton } from '../components/EndCard';
import Icon, { Chevron } from '../components/Icon';
import { startThreads } from '../home/threads';
import { headingFor } from '../seo';
import { MARK_CENTRE } from '../shapes';

const HEADING = headingFor('/', null) ?? (
  <><small>Business automation agency</small> <span>We automate</span> <span>the busywork.</span></>
);

const list = (n) => Array.from({ length: n }, (_, i) => i);
const Months = () => (
  <div className="v12" aria-hidden="true">
    {list(12).map((i) => <i key={i} style={{ '--h': `${24 + Math.round((76 * (i + 1)) / 12)}%`, '--d': `${i * 70}ms` }} />)}
  </div>
);
const Reps = () => (
  <div className="v80" aria-hidden="true">
    {list(80).map((i) => <i key={i} className={i < 14 ? 'was' : undefined} style={{ '--d': `${Math.max(0, i - 14) * 18}ms` }} />)}
  </div>
);
const Steps = () => (
  <div className="v5" aria-hidden="true">
    {['Enquiry', 'Call booked', 'Reminder', 'Follow-up', 'New client'].map((t, i) => <i key={t} style={{ '--d': `${i * 230}ms` }}><b>{t}</b></i>)}
  </div>
);
const Stars = () => (
  <span className="stars" role="img" aria-label="Five out of five stars">
    {list(5).map((i) => (
      <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.2L12 18l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z" />
      </svg>
    ))}
  </span>
);

/**
 * The home page. Five coloured threads, one per service, come out of the logo
 * and run the whole page (src/home/threads.js draws them over this markup).
 * Everything reads without them: they are decoration.
 */
const HomePage = () => {
  const main = useRef(null);
  useEffect(() => startThreads(main.current), []);

  return (
    <main id="content" tabIndex={-1} className="home" ref={main}>
<section className="hero"><div className="wrap"><h1>{HEADING}</h1><p>Wrkmatic connects the tools your team already uses, so work gets done without anyone chasing it.</p><div className="cta"><a className="btn" href="/contact">Book a call <Chevron /></a><a className="txt" href="#services">See our services</a></div>
 <div className="mach" id="mach" aria-hidden="true">
  <span className="pill in glass" data-c="#25d366" style={{ '--r': '0' }}><Icon name="whatsapp" /><b>WhatsApp</b></span><span className="pill in glass" data-c="#ea4335" style={{ '--r': '1' }}><Icon name="gmail" /><b>Gmail</b></span><span className="pill in glass" data-c="#ff7a59" style={{ '--r': '2' }}><Icon name="hubspot" /><b>HubSpot</b></span><span className="pill in glass" data-c="#4285f4" style={{ '--r': '3' }}><Icon name="calendar" /><b>Calendar</b></span><span className="pill in glass" data-c="#635bff" style={{ '--r': '4' }}><Icon name="stripe" /><b>Stripe</b></span>
  <span className="pill out glass" style={{ '--r': '0', '--c': 'var(--c4)' }}><Icon name="chat" /><b>AI agents</b></span><span className="pill out glass" style={{ '--r': '1', '--c': 'var(--c3)' }}><Icon name="person" /><b>CRM</b></span><span className="pill out glass" style={{ '--r': '2', '--c': 'var(--c2)' }}><Icon name="bars" /><b>Dashboards</b></span><span className="pill out glass" style={{ '--r': '3', '--c': 'var(--c1)' }}><Icon name="grid" /><b>Custom apps</b></span><span className="pill out glass" style={{ '--r': '4', '--c': 'var(--c0)' }}><Icon name="flow" /><b>Workflows</b></span>
  <div className="hub glass" id="hub"><svg id="core"><defs><clipPath id="mk"><use href="#wb" /><use href="#wa" /></clipPath><linearGradient id="five" x1="0" x2="564" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#10b26c" /><stop offset=".25" stopColor="#2a6bff" /><stop offset=".5" stopColor="#7c4dff" /><stop offset=".75" stopColor="#ff5f45" /><stop offset="1" stopColor="#ffb000" /></linearGradient></defs><g id="strands" /><g id="w"><g fill="#1d1d1f"><use href="#wb" /><use href="#wa" /></g><g clipPath="url(#mk)"><path id="light" d={MARK_CENTRE} fill="none" stroke="url(#five)" strokeWidth="66" strokeLinecap="round" strokeLinejoin="round" visibility="hidden" /></g></g></svg></div></div></div>
 <div className="turn" data-turn="L" /></section>

<section className="wrap laneL clients" id="clients"><h2>Companies we’ve worked with</h2>
<article className="cl" data-lane="0" style={{ '--c': 'var(--c0)' }}><div className="who glass"><img className="x" src="/img/expedient.png" alt="Expedient Medicolegal Services" /></div><div className="got glass"><div><b data-count="money">$1M</b><p>saved in a year, on work that used to be done by hand or sent out</p></div><Months /></div></article>
<article className="cl" data-lane="4" style={{ '--c': 'var(--c4)' }}><div className="who glass"><img className="v" src="/img/voltafy-dark.svg" alt="Voltafy" width="832" height="236" /></div><div className="got glass"><div><b data-count="hours">20 hours</b><p>of sales admin a week, gone, while their team grew from 14 reps to 80+</p></div><Reps /></div></article>
<article className="cl" data-lane="1" style={{ '--c': 'var(--c1)' }}><div className="who glass"><img src="/img/halyard-black.svg" alt="Halyard Advisory" width="341" height="42" /></div><div className="got glass"><div><b>Every enquiry</b><p>followed up without anyone chasing, from first message to new client</p></div><Steps /></div></article>
<p className="also">And for an online store, <strong>$43K in lost sales</strong> won back in 90 days.</p></section>

<div id="services"><div className="wrap laneL shead"><h2>What we do</h2><p>Five services, usually working together. Most clients start with one.</p></div>
<section className="wrap s laneL" style={{ '--c': 'var(--c4)' }}><div className="art" id="ai" aria-hidden="true"><span className="tile glass" style={{ '--x': '13%', '--y': '16%' }}><Icon name="whatsapp" /><b>WhatsApp</b></span><span className="tile glass" style={{ '--x': '13%', '--y': '46%' }}><Icon name="gmail" /><b>Email</b></span><span className="tile glass" style={{ '--x': '13%', '--y': '76%' }}><Icon name="doc" /><b>Documents</b></span><span className="tile glass big" style={{ '--x': '50%', '--y': '46%' }}><Icon name="claude" /></span><span className="tile glass" style={{ '--x': '87%', '--y': '16%' }}><Icon name="chat" /><b>Answered</b></span><span className="tile glass" style={{ '--x': '87%', '--y': '46%' }}><Icon name="cal" /><b>Booked in</b></span><span className="tile glass" style={{ '--x': '87%', '--y': '76%' }}><Icon name="person" /><b>Asks you</b></span></div>
 <div><h3>AI agents</h3><p>They answer enquiries, sort the inbox and read the long documents. When one isn’t sure, it asks a person.</p><a className="txt" href="/ai-agents-for-business">More on AI agents <Chevron /></a></div></section>
<div className="sweep" data-turn="R" />
<section className="wrap s laneR" style={{ '--c': 'var(--c0)' }}><div className="art" id="flow" aria-hidden="true"><span className="tile glass" style={{ '--x': '13%', '--y': '26%' }}><Icon name="shopify" /></span><span className="tile glass" style={{ '--x': '50%', '--y': '26%' }}><Icon name="stripe" /></span><span className="tile glass" style={{ '--x': '87%', '--y': '26%' }}><Icon name="sheets" /></span><span className="tile glass" style={{ '--x': '87%', '--y': '74%' }}><Icon name="notion" /></span><span className="tile glass" style={{ '--x': '50%', '--y': '74%' }}><Icon name="calendar" /></span><span className="tile glass" style={{ '--x': '13%', '--y': '74%' }}><Icon name="gmail" /></span></div>
 <div><h3>Workflow automation</h3><p>Something happens in one tool and the others follow. No copying across, and no “did anyone update the sheet?”</p><a className="txt" href="/workflow-automation">More on workflow automation <Chevron /></a></div></section>
<div className="sweep" data-turn="L" />
<section className="wrap s laneL" style={{ '--c': 'var(--c3)' }}><div className="art" id="crm" aria-hidden="true"><span className="chip glass" style={{ '--x': '18%', '--y': '14%' }}>HubSpot</span><span className="chip glass" style={{ '--x': '50%', '--y': '14%' }}>Salesforce</span><span className="chip glass" style={{ '--x': '82%', '--y': '14%' }}>Pipedrive</span><span className="chip glass" style={{ '--x': '18%', '--y': '36%' }}>GoHighLevel</span><span className="chip glass" style={{ '--x': '50%', '--y': '36%' }}>Zoho</span><span className="chip glass" style={{ '--x': '82%', '--y': '36%' }}>monday.com</span><span className="chip glass win" style={{ '--x': '18%', '--y': '74%' }}>Enquiry</span><span className="chip glass win" style={{ '--x': '50%', '--y': '74%' }}>Call booked</span><span className="chip glass win" style={{ '--x': '82%', '--y': '74%' }}>Won</span></div>
 <div><h3>CRM setup and automation</h3><p>HubSpot, Salesforce, Pipedrive, GoHighLevel, Zoho, monday.com, or whichever one you’re on. We set it up, clean it up, and make sure every enquiry is followed until it’s a yes or a no.</p><a className="txt" href="/hubspot-integration-and-automation">More on CRM automation <Chevron /></a></div></section>
<div className="sweep" data-turn="R" />
<section className="wrap s laneR" style={{ '--c': 'var(--c1)' }}><div className="art" id="app" aria-hidden="true"><div className="mos"><span className="glass" style={{ gridArea: '1/1/2/3', '--dx': '-10px', '--dy': '-14px' }}>Quotes</span><span className="glass" style={{ gridArea: '1/3/2/5', '--dx': '10px', '--dy': '-14px' }}>Customers</span><span className="glass" style={{ gridArea: '2/1/3/2', '--dx': '-18px', '--dy': '0px' }}>Jobs</span><span className="glass mid" style={{ gridArea: '2/2/3/4', '--dx': '0px', '--dy': '0px' }}>Your app</span><span className="glass" style={{ gridArea: '2/4/3/5', '--dx': '18px', '--dy': '0px' }}>Team</span><span className="glass" style={{ gridArea: '3/1/4/3', '--dx': '-10px', '--dy': '14px' }}>Invoices</span><span className="glass" style={{ gridArea: '3/3/4/5', '--dx': '10px', '--dy': '14px' }}>Reports</span></div></div>
 <div><h3>Custom CRMs and apps</h3><p>When nothing off the shelf fits the way you work, we build the thing that does.</p><a className="txt" href="/custom-crm-development">More on custom CRMs <Chevron /></a></div></section>
<div className="sweep" data-turn="L" />
<section className="wrap s laneL" style={{ '--c': 'var(--c2)' }}><div className="art" id="dash" aria-hidden="true"><span className="bar glass" style={{ '--x': '18%', '--h': '26%' }} /><span className="bar glass" style={{ '--x': '34%', '--h': '38%' }} /><span className="bar glass" style={{ '--x': '50%', '--h': '33%' }} /><span className="bar glass" style={{ '--x': '66%', '--h': '52%' }} /><span className="bar glass" style={{ '--x': '82%', '--h': '66%' }} /><span className="day" style={{ '--x': '18%' }}>Mon</span><span className="day" style={{ '--x': '34%' }}>Tue</span><span className="day" style={{ '--x': '50%' }}>Wed</span><span className="day" style={{ '--x': '66%' }}>Thu</span><span className="day" style={{ '--x': '82%' }}>Fri</span></div>
 <div><h3>Dashboards and reporting</h3><p>The numbers you ask for every week, ready before you ask.</p><a className="txt" href="/business-dashboards">More on dashboards <Chevron /></a></div></section></div>

<section className="sec" id="how"><div className="wrap laneL"><h2>First system live in two weeks</h2></div><div className="rail" id="rail" aria-hidden="true"><div className="wrap" style={{ height: '100%' }}><i className="stop glass" style={{ '--x': '160px' }} /><i className="stop glass" style={{ '--x': 'calc(160px + (100% - 200px)/3)' }} /><i className="stop glass" style={{ '--x': 'calc(160px + (100% - 200px)/3*2)' }} /></div></div><div className="wrap laneL"><ol className="steps"><li><b>First call</b><h3>Show us the mess</h3><p>Walk us through your week. We find the job that costs you most.</p></li><li><b>Weeks one and two</b><h3>We build, your team tries it</h3><p>It runs on real work before it goes live, and we fix what they find.</p></li><li><b>From then on</b><h3>We stay part of the team</h3><p>We look after it, change it when you change, and take the next job off the list.</p></li></ol></div></section>

<section className="sec wrap laneR" id="reviews"><h2>What clients say</h2><div className="revs"><blockquote className="glass"><Stars /><p>Well what can I say an absolute dream to work with, Professional, timely, at sometimes working quicker than we could keep up (which is a good thing) it showed commitment to getting the job sorted. Will be using Victor again without a doubt</p><footer><img src="/img/halyard-black.svg" alt="Halyard Advisory" width="341" height="42" /></footer></blockquote><blockquote className="glass"><Stars /><p>It was a pleasure working with Victor! He is so proactive and doesn’t need very thorough instructions to work on a task and accomplish it. He is an expert on Hubspot and automations!</p><footer><img className="x" src="/img/expedient.png" alt="Expedient Medicolegal Services" /></footer></blockquote></div></section>

<section className="sec wrap laneR faq" id="questions"><h2>Questions</h2><div>
<details className="glass"><summary>Do we have to change the tools we use?</summary><p>Usually not. We start with what your team already knows and connect it. If something really is holding you back, we’ll say so.</p></details>
<details className="glass"><summary>Will the AI sound like a robot?</summary><p>Not if we’ve done our job. We write it from your own messages, you read the replies before it goes live, and anything unusual waits for a person.</p></details>
<details className="glass"><summary>Who owns what you build?</summary><p>You do. It runs in your accounts, with plain notes on how it works.</p></details>
<details className="glass"><summary>What happens when something breaks?</summary><p>We look after what we build. If something stops, we fix it, and we change it when your business changes.</p></details>
<details className="glass"><summary>Do you work with companies in the US?</summary><p>Yes. We’re based in Manchester and work with teams across the US, the UK and Europe.</p></details></div></section>

<section className="end"><div className="in" id="in" /><div className="wrap"><div className="card glass" id="card"><h2>What does your team still do by hand?</h2><p>Tell us in a 30 to 45 minute call, and we’ll tell you how we’d automate it.</p><BookButton /></div></div>
 <div className="fan" id="fan" /><div className="wrap ends" id="ends"><a className="glass" href="/workflow-automation" style={{ '--c': 'var(--c0)' }}>Workflow automation</a><a className="glass" href="/custom-crm-development" style={{ '--c': 'var(--c1)' }}>Custom CRMs and apps</a><a className="glass" href="/business-dashboards" style={{ '--c': 'var(--c2)' }}>Dashboards and reporting</a><a className="glass" href="/hubspot-integration-and-automation" style={{ '--c': 'var(--c3)' }}>CRM setup and automation</a><a className="glass" href="/ai-agents-for-business" style={{ '--c': 'var(--c4)' }}>AI agents</a></div>
</section>
    </main>
  );
};

export default HomePage;
