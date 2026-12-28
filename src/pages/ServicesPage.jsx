import EndCard from '../components/EndCard';
import PageHead from '../components/PageHead';
import ServiceLinks from '../components/ServiceLinks';
import { headingFor, seoPages } from '../seo';

const SERVICES = [
  {
    id:        'ai-automation',
    label:     'AI Automation Systems',
    headline:  'Cut the manual work. Keep the results.',
    body: [
      `Most businesses are sitting on a goldmine of time they don't know they're
       wasting. Chasing approvals. Re-entering data. Sending the same emails.
       Running reports by hand. None of it needs a human. It just hasn't been
       automated yet.`,
      `We come in, map out exactly where your team's time is going, and build
       systems that handle the repetitive work automatically. Not with a plug-in
       or an off-the-shelf tool, but with automation built specifically for how your
       business operates.`,
    ],
    features: [
      'Automated workflows between your tools and teams',
      'AI-powered data processing and reporting',
      'Client onboarding and follow-up sequences',
      'Internal task routing and approvals',
      "Custom integrations between systems that don't talk to each other",
    ],
    bottomLine: 'Your team stops doing the work a system should be doing. They start doing the work only they can do.',
  },
  {
    id:        'custom-software',
    label:     'Custom Software',
    headline:  'Software that fits your business. Not the other way around.',
    body: [
      `Off-the-shelf software is built for the average business. If you've ever
       found yourself saying 'we just work around that bit' or 'we had to change
       our process to fit the tool', that's the problem.`,
      `We build software from scratch that fits the way your business actually
       runs. Your processes, your data, your team. No unnecessary features bloating
       the system. No missing functionality you have to patch with spreadsheets.
       Just clean, purposeful software that does exactly what you need it to do.`,
    ],
    features: [
      'Custom CRMs built around your sales process',
      'Internal management and operations tools',
      'Client portals and dashboards',
      'Booking, scheduling and workflow systems',
      "Any software your business needs that doesn't exist yet",
    ],
    bottomLine: "If you've been making do with tools that almost work, this is what almost work actually costs you.",
  },
  {
    id:        'lead-generation',
    label:     'Lead Generation Systems',
    headline:  'A steady pipeline of the right people.',
    body: [
      `Lead generation breaks down in one of two ways: either there aren't
       enough leads coming in, or the ones that are coming in aren't worth chasing.
       Both problems cost you time and money.`,
      `We build lead generation systems that fix both. Finding the right prospects,
       qualifying them automatically and delivering them straight into your pipeline,
       so your sales team spends their time on conversations that actually go
       somewhere.`,
      `And because we build it as a system rather than a campaign, it keeps
       working. Not a one-off push that fades out after a month.`,
    ],
    features: [
      'Automated outbound prospecting and outreach',
      'Lead capture and qualification systems',
      'CRM integration so leads land exactly where they should',
      "Follow-up sequences that nurture until they're ready",
      "Reporting so you always know what's working",
    ],
    bottomLine: "Your pipeline should be filling itself. If it isn't, that's what we fix.",
  },
];

const ServicesPage = () => (
  <main id="content" tabIndex={-1}>
    <PageHead title={headingFor('/services', 'What we build, and how we build it.')}>
      The label matters less than what you’re actually trying to fix. We’ll work out which of these you need, or whether
      you need a mix, on the first call.
    </PageHead>

    {SERVICES.map((s, i) => (
      <section key={s.id} id={s.id} className="wrap svc" style={{ '--c': `var(--c${[4, 1, 0][i]})` }}>
        <div className="svc-words">
          <p className="svc-label">{s.label}</p>
          <h2>{s.headline}</h2>
          {s.body.map((para) => <p key={para}>{para}</p>)}
          <p className="svc-end">{s.bottomLine}</p>
        </div>
        <div className="svc-list">
          <h3>What this looks like in practice</h3>
          <ul>
            {s.features.map((f) => <li key={f}><span className="glass">{f}</span></li>)}
          </ul>
        </div>
      </section>
    ))}

    {seoPages.length > 0 ? (
      <nav className="wrap more" aria-labelledby="more">
        <h2 id="more">Find your situation</h2>
        <ServiceLinks />
      </nav>
    ) : null}

    <EndCard title="Not sure which service fits your situation?">
      Most clients come to us knowing something is broken but not knowing exactly what to build. That’s what the first
      call is for.
    </EndCard>
  </main>
);

export default ServicesPage;
