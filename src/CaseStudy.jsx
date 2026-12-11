import { Fragment, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router';
import { useReveal } from './motion.js';
import { CurtainLink } from './navigation.jsx';
import { projects } from './projects.js';

const contents = [
  ['problem', 'Problem'], ['architecture', 'Architecture'], ['flow', 'Flowchart'],
  ['working', 'Internals'], ['results', 'Results'], ['source', 'Source'],
];

function Links({ links }) {
  return (
    <div className="case-links">
      {links.map(({ label, href }) => (
        <a href={href} key={href}>{label} <span aria-hidden="true">↗︎</span></a>
      ))}
    </div>
  );
}

function DiagramFlow({ nodes }) {
  return (
    <ol className="diagram-flow">
      {nodes.map((node, index) => (
        <li key={index}>
          {node.branches ? (
            <ul className="diagram-branches">
              {node.branches.map((branch, branchIndex) => (
                <li key={branchIndex}><DiagramFlow nodes={branch} /></li>
              ))}
            </ul>
          ) : (
            <span className={`diagram-node${node.decision ? ' diagram-decision' : ''}`}>
              <strong>{node.label}</strong>
              {node.detail && <small>{node.detail}</small>}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function CaseSection({ section }) {
  const { id, heading, paragraphs, diagrams, steps, modules, links } = section;

  return (
    <section className="case-section" id={id} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>{heading}</h2>
      <div className="case-copy">
        {paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {diagrams?.map(({ caption, nodes }) => (
          <figure className="diagram" key={caption}>
            <figcaption>{caption}</figcaption>
            <DiagramFlow nodes={nodes} />
          </figure>
        ))}
        {steps && <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>}
        {modules && (
          <dl>
            {modules.map(({ term, detail }) => (
              <Fragment key={term}><dt>{term}</dt><dd>{detail}</dd></Fragment>
            ))}
          </dl>
        )}
        {links && <Links links={links} />}
      </div>
    </section>
  );
}

function CaseStudy({ project, next, isDark, toggleTheme }) {
  const root = useRef(null);
  useReveal(root, '.case-section h2, .diagram', 'case-enter', .15, true);

  useEffect(() => {
    document.title = `${project.name} | Piyush Kanojiya`;
    document.querySelector('meta[name="description"]').content = project.intro;
  }, [project]);

  return (
    <>
      <header className="case-header">
        <CurtainLink to="/#work">← Back to work</CurtainLink>
        <button type="button" data-case-theme aria-pressed={isDark} onClick={toggleTheme}>Dark mode</button>
      </header>
      <main ref={root}>
        <header className="case-hero">
          <p className="case-kicker">Project {project.number} / {project.category}</p>
          <h1 className="case-title" aria-label={project.name}>
            {project.title.map(line => <span key={line}>{line}</span>)}
          </h1>
          <p className="case-lede">{project.intro}</p>
          <dl className="case-facts">
            {project.facts.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <Links links={project.links} />
        </header>
        <nav className="case-contents" aria-label="Case study contents">
          {contents.map(([id, label]) => <Link key={id} to={'#' + id}>{label}</Link>)}
        </nav>
        {project.sections.map(section => <CaseSection section={section} key={section.id} />)}
      </main>
      <footer className="case-footer">
        <CurtainLink to="/#work">← All projects</CurtainLink>
        <CurtainLink to={'/projects/' + next.slug}>Next project · {next.name} →</CurtainLink>
      </footer>
    </>
  );
}

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Piyush Kanojiya';
    document.querySelector('meta[name="description"]').content = 'Return to the portfolio to browse the case studies.';
  }, []);

  return (
    <main className="case-hero">
      <h1 className="case-title">Page not found</h1>
      <div className="case-links"><CurtainLink to="/#work">← Back to work</CurtainLink></div>
    </main>
  );
}

export default function CaseStudyRoute(props) {
  const { slug } = useParams();
  const index = projects.findIndex(project => project.slug === slug);
  if (index === -1) return <NotFound />;

  return <CaseStudy key={slug} project={projects[index]} next={projects[(index + 1) % projects.length]} {...props} />;
}
