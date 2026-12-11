import { useCurtain } from './navigation.jsx';
import './styles/inspirations.css';

const influences = [
  {
    id: 'terry-a-davis',
    name: 'Terry A. Davis',
    title: 'The beauty of understanding the machine',
    theme: 'First principles',
    values: 'Computer science · Curiosity · First principles · Love of code',
    paragraphs: [
      "Terry A. Davis's work reminds me of the fascination at the heart of computing: understanding how things work beneath the abstractions we use every day.",
      'His creation of TempleOS reflects a remarkable commitment to exploring an idea by building it. It inspires me to look more closely at the machine itself—to stay curious about systems, code, and the relationship between software and hardware.',
      'I want to keep experimenting, learning from fundamentals, and writing code not only to ship a product, but sometimes simply to understand what a computer can do.',
    ],
    takeaway: "Don't just use the machine. Understand it.",
  },
  {
    id: 'steve-jobs',
    name: 'Steve Jobs',
    title: 'The art of caring about every detail',
    theme: 'Craftsmanship',
    values: 'Craftsmanship · Simplicity · Attention to detail',
    paragraphs: [
      'Steve Jobs shaped how I think about the experience of using technology. Great engineering is not just about making something work; it is about caring enough to make every part of it feel intentional.',
      'The details people might never consciously notice are often what separate something ordinary from something extraordinary. From the interface to the smallest interaction, everything should have a reason to exist.',
      'I want to build software that feels effortless on the surface because someone cared deeply about the complexity underneath.',
    ],
    takeaway: "Don't just make it functional. Make it thoughtful.",
  },
];

const principles = [
  ['Craft with intention.', 'Care about the smallest details and the experience they create.'],
  ['Understand deeply.', 'Look beneath abstractions and learn how the machine works.'],
  ['Build with purpose.', 'Give every design and engineering decision a reason.'],
  ['Stay curious.', 'Never lose the joy of exploring, experimenting, and creating.'],
];

export function InspirationsPreview() {
  const { scrollToSection } = useCurtain();

  return (
    <aside className="inspirations-preview reveal" aria-labelledby="inspirations-preview-title">
      <h3 id="inspirations-preview-title">My<br />Inspirations</h3>
      <ul>
        {influences.map(({ id, name, theme }) => (
          <li key={id}>
            <a href={'#' + id} onClick={event => scrollToSection(event, id)}>
              <span>
                <strong>{name}</strong>
                <small>{theme}</small>
              </span>
              <span aria-hidden="true">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default function Inspirations() {
  return (
    <section className="section inspirations" id="inspirations" aria-labelledby="inspirations-title">
      <header className="inspirations-intro">
        <h2 className="section-title" id="inspirations-title">The People Behind My Thinking</h2>
        <p>I find myself somewhere between two different worlds.</p>
      </header>

      <div className="inspirations-grid">
        {influences.map(({ id, name, title, values, paragraphs, takeaway }) => (
          <article className="inspirations-essay" key={id} id={id} aria-labelledby={id + '-title'}>
            <div>
              <h3 id={id + '-title'}>{name}</h3>
              <p className="inspirations-subtitle">{title}</p>
              <p className="inspirations-values"><strong>{values}</strong></p>
            </div>
            <div className="inspirations-copy">
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <p className="inspirations-takeaway"><strong>What I take from him:</strong> {takeaway}</p>
          </article>
        ))}
        <div className="inspirations-principles">
          <h3>The philosophy I want to carry forward</h3>
          <ul>
            {principles.map(([label, text]) => (
              <li key={label}><strong>{label}</strong> {text}</li>
            ))}
          </ul>
        </div>
        <div className="inspirations-synthesis inspirations-copy">
          <h3>Where the two meet</h3>
          <p>Steve Jobs reminds me to care about what people experience. Terry A. Davis reminds me to stay fascinated by what makes it possible.</p>
          <p>One perspective pushes me toward thoughtful craftsmanship; the other keeps me curious about computers at their foundations.</p>
          <p><strong>That's the kind of engineer I aspire to become.</strong></p>
        </div>
      </div>
    </section>
  );
}
