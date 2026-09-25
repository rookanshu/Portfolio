import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroField from '../components/HeroField';
import ProjectSection from '../components/ProjectSection';
import { education } from './data/portfolio';

const chapters = [
  { number: '01', label: 'Position', href: '#intro' },
  { number: '02', label: 'Selected work', href: '#work' },
  { number: '03', label: 'Systems', href: '#systems' },
  { number: '04', label: 'Process', href: '#process' },
  { number: '05', label: 'Field notes', href: '#notes' },
  { number: '06', label: 'About', href: '#about' },
  { number: '07', label: 'Contact', href: '#contact' },
] as const;

const notes = [
  'Make the invisible state visible: scheduling traces, seat allocation, wallet state.',
  'Prefer a small, inspectable system over an unexplained abstraction.',
  'Keep the interface quiet so the engineering can be read clearly.',
];

export default function Home() {
  return (
    <>
      <Header />
      <div className="chapter-shell">
        <aside className="chapter-rail" aria-label="Chapters overview">
          <div className="rail-mark">
            <span className="rail-tag">31.2560N</span>
            <span className="rail-code">HB / 26</span>
          </div>

          <nav className="chapter-nav" aria-label="Chapter navigation">
            {chapters.map(({ number, label, href }) => (
              <a href={href} key={label} className="chapter-link">
                <span>{label}</span>
                <small>
                  {number} · {label}
                </small>
              </a>
            ))}
          </nav>

          <div className="rail-status">
            <span>01 / 07</span>
            <span>00%</span>
          </div>
        </aside>

        <main className="chapter-stream">
          <section id="intro" className="chapter chapter-intro">
            <p className="chapter-kicker">Ground truth / India / Open to internship and software engineering roles</p>
            <h1>
              Himanshu
              <span>Bhandari</span>
            </h1>
            <p className="chapter-role">Software developer</p>
            <p className="chapter-deck">
              I build systems the way they will need to be maintained. I design the layers between a model and a person,
              document the architecture before the code, and turn difficult decisions into readable interfaces.
            </p>

            <div className="chapter-actions">
              <a href="#work" className="chapter-button chapter-button--primary">
                View the systems <span>↓</span>
              </a>
              <a href="https://github.com/rookanshu/" target="_blank" rel="noreferrer" className="chapter-button">GitHub ↗</a>
              <a href="/contact" className="chapter-button">Contact</a>
            </div>

            <div className="chapter-stat-grid">
              <div>
                <span>Systems</span>
                <strong>6</strong>
              </div>
              <div>
                <span>Readings</span>
                <strong>28</strong>
              </div>
              <div>
                <span>Ground samples</span>
                <strong>47</strong>
              </div>
              <div>
                <span>Languages</span>
                <strong>5</strong>
              </div>
            </div>

            <HeroField />
          </section>

          <ProjectSection />

          <section id="systems" className="chapter chapter-panel">
            <div className="panel-heading">
              <span className="chapter-number">03</span>
              <div>
                <p className="eyebrow">03 / SYSTEMS</p>
                <h2>Interfaces, made legible.</h2>
              </div>
            </div>

            <div className="system-layout">
              <div className="system-diagram">
                <div className="diagram-line" />
                <div className="diagram-node active">USER</div>
                <div className="diagram-node">FRONTEND</div>
                <div className="diagram-node">LOGIC</div>
                <div className="diagram-node">DATA</div>
                <span className="diagram-caption">A useful system exposes its seams.</span>
              </div>

              <div className="system-copy">
                <p>
                  Whether the project is a desktop application, a Python simulation, or a web interface, the useful question is the same:
                  what is happening between input and result?
                </p>

                <div className="decision">
                  <span>Decision / 01</span>
                  <strong>Show the intermediate state.</strong>
                  <p>Visual output is part of the explanation, not decoration around it.</p>
                </div>

                <div className="decision">
                  <span>Trade-off / 01</span>
                  <strong>Clarity over decoration.</strong>
                  <p>Small diagrams and precise labels make behavior easier to inspect.</p>
                </div>
              </div>
            </div>
          </section>

          <section id="process" className="chapter chapter-panel">
            <div className="panel-heading">
              <span className="chapter-number">04</span>
              <div>
                <p className="eyebrow">04 / ENGINEERING PROCESS</p>
                <h2>Write it down while it is true.</h2>
              </div>
            </div>

            <div className="process-grid">
              <div>
                <span>01</span>
                <h3>Frame</h3>
                <p>Name the problem before choosing the shape of the solution.</p>
              </div>
              <div>
                <span>02</span>
                <h3>Build</h3>
                <p>Keep the core path small enough to understand and change.</p>
              </div>
              <div>
                <span>03</span>
                <h3>Inspect</h3>
                <p>Use the output—traces, states, records—to test the model.</p>
              </div>
              <div>
                <span>04</span>
                <h3>Record</h3>
                <p>Leave the reasoning where the next person can find it.</p>
              </div>
            </div>
          </section>

          <section id="notes" className="chapter chapter-panel">
            <div className="panel-heading">
              <span className="chapter-number">05</span>
              <div>
                <p className="eyebrow">05 / FIELD NOTES</p>
                <h2>Small observations from the work.</h2>
              </div>
            </div>

            <div className="notes-list">
              {notes.map((note, i) => (
                <div className="note" key={note}>
                  <span>0{i + 1}</span>
                  <p>{note}</p>
                  <b>↗</b>
                </div>
              ))}
            </div>
          </section>

          <section id="about" className="chapter chapter-panel">
            <div className="panel-heading">
              <span className="chapter-number">06</span>
              <div>
                <p className="eyebrow">06 / ABOUT</p>
                <h2>A student of how systems behave.</h2>
              </div>
            </div>

            <div className="about-grid">
              <p className="about-lede">
                I am Himanshu, a B.Tech Computer Science and Engineering student at Lovely Professional University.
                I work with Java, Python, JavaScript, and web technologies to turn an idea into a testable system.
              </p>

              <div className="education-record">
                <span>Education</span>
                <strong>{education.degree}</strong>
                <p>{education.institution}</p>
                <p>{education.period} · {education.location}</p>
                <small>{education.expected}</small>
              </div>
            </div>
          </section>

          <section id="contact" className="chapter chapter-panel chapter-panel--contact">
            <div className="contact-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className="eyebrow">07 / CONTACT</p>
            <h2>
              Let’s build
              <em>something useful.</em>
            </h2>
            <p>
              Open to internships, software development opportunities, and technical projects where the reasoning matters.
            </p>
            <div className="contact-row">
              <a className="contact-link" href="https://github.com/rookanshu/" target="_blank" rel="noreferrer">
                Find the work on GitHub <span>↗</span>
              </a>
              <a className="contact-page-link" href="/contact">
                Open the full contact page <span>↗</span>
              </a>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
