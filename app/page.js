import profile from '../lib/profile';
import FlowDiagram from '../components/FlowDiagram';

const NAV = [
  ['experience', 'Experience'],
  ['expertise', 'Expertise'],
  ['education', 'Education'],
  ['publications', 'Publications'],
];

function Section({ id, title, children }) {
  return (
    <section className="block" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      <div className="block-body">{children}</div>
    </section>
  );
}

function Row({ year, children }) {
  return (
    <li className="row">
      <span className="row-year">{year}</span>
      <div>{children}</div>
    </li>
  );
}

function PlainList({ items, spaced = false }) {
  return (
    <ul className={spaced ? 'plain spaced' : 'plain'}>
      {items.map((item) => (
        <li key={typeof item === 'string' ? item : item.key}>{typeof item === 'string' ? item : item.node}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  const p = profile;
  const current = p.experience.find((x) => x.current);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <span className="top-name">{p.name}</span>
        <nav aria-label="Sections">
          <ul className="top-nav">
            {NAV.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="top-mail" href={`mailto:${p.email}`}>Contact</a>
      </header>

      <main id="main">
        <div className="hero">
          <h1>
            {p.name}
            <span className="cred">, {p.credentials}</span>
          </h1>
          <p className="role">
            <span className="role-now">{current.title}, {current.institute.split(',')[0]}</span>
            <span className="role-rest">{p.discipline}. {p.location}.</span>
          </p>
          <FlowDiagram profile={p} />
        </div>

        <Section id="profile" title="Profile">
          <p className="lede">{p.summary}</p>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="rows">
            {p.experience.map((x) => (
              <Row key={x.title} year={x.years}>
                <h3>
                  {x.title}
                  {x.current && <span className="badge badge-now">Current</span>}
                </h3>
                <p className="row-org">{x.department}. {x.institute}.</p>
                <p className="muted">{x.period}</p>
                {x.responsibilities && (
                  <ul className="duties">
                    {x.responsibilities.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                )}
              </Row>
            ))}
          </ol>
        </Section>

        <Section id="expertise" title="Expertise">
          <div className="split">
            <div>
              <h3>Research areas</h3>
              <PlainList items={p.research} />
            </div>
            <div>
              <h3>Subjects taught</h3>
              <PlainList items={p.teaching} />
            </div>
          </div>
        </Section>

        <Section id="education" title="Education">
          <ol className="rows">
            {p.education.map((e) => (
              <Row key={e.degree} year={e.year}>
                <h3>
                  {e.degree}
                  {e.honour && <span className="badge badge-gold">{e.honour}</span>}
                </h3>
                <p>{e.institute}. Scored {e.score}.</p>
              </Row>
            ))}
          </ol>
        </Section>

        <Section id="plant" title="Projects and industrial training">
          <h3>Projects</h3>
          <PlainList
            spaced
            items={p.projects.map((x) => ({
              key: x.title,
              node: <>{x.title}. <span className="muted">{x.context}.</span></>,
            }))}
          />
          <h3>Industrial training</h3>
          <PlainList
            spaced
            items={p.training.map((t) => ({
              key: t.where,
              node: <>{t.where}. <span className="muted">{t.what}, {t.when}.</span></>,
            }))}
          />
        </Section>

        <Section id="publications" title="Publications">
          <h3>Journal article</h3>
          <ol className="rows">
            {p.journal.map((j) => (
              <Row key={j.doi} year={j.year}>
                <p className="paper-title">{j.title}</p>
                <p className="muted">
                  {j.authors}. {j.venue}.{' '}
                  <a href={`https://doi.org/${j.doi}`} rel="noopener">doi:{j.doi}</a>
                </p>
              </Row>
            ))}
          </ol>
          <h3>Conference papers</h3>
          <ol className="rows">
            {p.conferences.map((c) => (
              <Row key={c.title} year={c.year}>
                <p className="paper-title">{c.title}</p>
                <p className="muted">{c.scope} conference. {c.venue}.</p>
              </Row>
            ))}
          </ol>
        </Section>

        <Section id="recognition" title="Awards and activities">
          <ol className="rows">
            {p.awards.map((a) => (
              <Row key={a.title} year={a.year}>
                <p>{a.title}</p>
              </Row>
            ))}
          </ol>
          <h3>Seminars, workshops and events</h3>
          <ol className="rows">
            {p.events.map((e) => (
              <Row key={e.title} year={e.year}>
                <p>{e.title}</p>
                <p className="muted">{e.kind}, {e.host}.</p>
              </Row>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills and languages">
          <div className="split">
            <div>
              <h3>Professional skills</h3>
              <PlainList items={p.skills} />
            </div>
            <div>
              <h3>Languages</h3>
              <PlainList items={p.languages} />
            </div>
          </div>
        </Section>
      </main>

      <footer className="titleblock" aria-label="Contact and summary">
        <div className="tb-cell tb-wide">
          <span className="tb-label">Engineer</span>
          <span className="tb-value tb-name">{p.name}, {p.credentials}</span>
        </div>
        <div className="tb-cell">
          <span className="tb-label">Current role</span>
          <span className="tb-value">{current.title}, {current.institute.split(',')[0]}</span>
        </div>
        <div className="tb-cell">
          <span className="tb-label">Location</span>
          <span className="tb-value">{p.location}</span>
        </div>
        <div className="tb-cell">
          <span className="tb-label">Discipline</span>
          <span className="tb-value">Chemical and petrochemical engineering</span>
        </div>
        <div className="tb-cell">
          <span className="tb-label">Contact</span>
          <span className="tb-value"><a href={`mailto:${p.email}`}>{p.email}</a></span>
        </div>
      </footer>
    </>
  );
}
