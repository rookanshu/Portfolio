import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroField from '../components/HeroField';
import ProjectSection from '../components/ProjectSection';
import ChapterRail from '../components/ChapterRail';
import SystemDiagram from '../components/SystemDiagram';
import ProcessGrid from '../components/ProcessGrid';
import {
  CountUp,
  FadeInUp,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { projects, technologies } from './data/portfolio';
import educationHistory from './data/education.json';
import skillsData from './data/skills.json';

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

const totalRepos = projects.length;
const originalCount = projects.filter((p) => p.provenance === 'Original project').length;
const languageCount = technologies.find((t) => t.group === 'Languages')?.items.length ?? 0;
const stackCount = technologies.reduce((sum, g) => sum + g.items.length, 0);

export default function Home() {
  return (
    <>
      <Header />
      <div className="chapter-shell">
        <ChapterRail chapters={chapters} />

        <main className="chapter-stream">
          <section id="intro" className="chapter chapter-intro">
            <div className="hero-grid">
              <div className="hero-copy-col">
                <FadeInUp delay={0.05}>
                  <p className="chapter-kicker">
                    Ground truth / India / Open to internship and software engineering roles
                  </p>
                </FadeInUp>
                <FadeInUp delay={0.12}>
                  <h1>
                    Himanshu
                    <span>Bhandari</span>
                  </h1>
                </FadeInUp>
                <FadeInUp delay={0.2}>
                  <p className="chapter-role">Software developer</p>
                  <p className="chapter-deck">
                    I build systems the way they will need to be maintained. I design the layers between a model and a person,
                    document the architecture before the code, and turn difficult decisions into readable interfaces.
                  </p>
                </FadeInUp>

                <FadeInUp delay={0.28}>
                  <div className="chapter-actions">
                    <a href="#work" className="chapter-button chapter-button--primary">
                      View the systems <span>↓</span>
                    </a>
                    <a
                      href="https://github.com/rookanshu/"
                      target="_blank"
                      rel="noreferrer"
                      className="chapter-button"
                    >
                      GitHub ↗
                    </a>
                    <a href="/contact" className="chapter-button">
                      Contact
                    </a>
                  </div>
                </FadeInUp>
              </div>

              <div className="hero-field-col">
                <HeroField />
              </div>
            </div>

            <FadeInUp delay={0.35}>
              <div className="chapter-stat-grid">
                <div>
                  <span>Repositories</span>
                  <strong>
                    <CountUp target={totalRepos} />
                  </strong>
                </div>
                <div>
                  <span>Original builds</span>
                  <strong>
                    <CountUp target={originalCount} />
                  </strong>
                </div>
                <div>
                  <span>Languages</span>
                  <strong>
                    <CountUp target={languageCount} />
                  </strong>
                </div>
                <div>
                  <span>Stack tools</span>
                  <strong>
                    <CountUp target={stackCount} />
                  </strong>
                </div>
              </div>
            </FadeInUp>
          </section>

          <ProjectSection />

          <section id="systems" className="chapter chapter-panel">
            <FadeInUp>
              <div className="panel-heading">
                <span className="chapter-number">03</span>
                <div>
                  <p className="eyebrow">03 / SYSTEMS</p>
                  <h2>Interfaces, made legible.</h2>
                </div>
              </div>
            </FadeInUp>

            <div className="system-layout">
              <FadeInUp delay={0.1}>
                <SystemDiagram />
              </FadeInUp>

              <FadeInUp delay={0.18} className="system-copy">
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
              </FadeInUp>
            </div>
          </section>

          <section id="process" className="chapter chapter-panel">
            <FadeInUp>
              <div className="panel-heading">
                <span className="chapter-number">04</span>
                <div>
                  <p className="eyebrow">04 / ENGINEERING PROCESS</p>
                  <h2>Write it down while it is true.</h2>
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <ProcessGrid />
            </FadeInUp>
          </section>

          <section id="notes" className="chapter chapter-panel">
            <FadeInUp>
              <div className="panel-heading">
                <span className="chapter-number">05</span>
                <div>
                  <p className="eyebrow">05 / FIELD NOTES</p>
                  <h2>Small observations from the work.</h2>
                </div>
              </div>
            </FadeInUp>

            <StaggerGrid className="notes-list">
              {notes.map((note, i) => (
                <StaggerItem className="note" key={note}>
                  <span>0{i + 1}</span>
                  <p>{note}</p>
                  <b>↗</b>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>

          <section id="about" className="chapter chapter-panel">
            <FadeInUp>
              <div className="panel-heading">
                <span className="chapter-number">06</span>
                <div>
                  <p className="eyebrow">06 / ABOUT</p>
                  <h2>A student of how systems behave.</h2>
                </div>
              </div>
            </FadeInUp>

            <div className="about-grid">
              <FadeInUp delay={0.1}>
                <p className="about-lede">
                  I am Himanshu, a B.Tech Computer Science and Engineering student at Lovely Professional University.
                  I work with Java, Python, JavaScript, and web technologies to turn an idea into a testable system.
                </p>

                <div className="about-tech-groups">
                  {technologies.map((group) => (
                    <div key={group.group} className="about-tech-group">
                      <span>{group.group}</span>
                      <div className="tags">
                        {group.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="about-tech-group">
                    <span>Working strengths</span>
                    <div className="tags">
                      {skillsData.softSkills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.18}>
                <div className="education-timeline">
                  <span className="edu-timeline-label">Academic Record</span>
                  {educationHistory.map((item, idx) => (
                    <div className="education-record" key={`${item.institution}-${item.period}`}>
                      <span className="edu-step">0{idx + 1} · {item.period}</span>
                      <strong>
                        {item.degree}
                        {item.field ? `, ${item.field}` : ''}
                      </strong>
                      <p>{item.institution}</p>
                      <small>
                        {item.location}
                        {item.cgpa ? ` · CGPA ${item.cgpa}/${item.scale}` : ''}
                        {item.percentage ? ` · ${item.percentage}%` : ''}
                      </small>
                    </div>
                  ))}
                </div>
              </FadeInUp>
            </div>
          </section>

          <section id="contact" className="chapter chapter-panel chapter-panel--contact">
            <div className="contact-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <FadeInUp>
              <p className="eyebrow">07 / CONTACT</p>
              <h2>
                Let’s build
                <em>something useful.</em>
              </h2>
              <p>
                Open to internships, software development opportunities, and technical projects where the reasoning matters.
              </p>
              <div className="contact-row">
                <a
                  className="contact-link"
                  href="https://github.com/rookanshu/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Find the work on GitHub <span>↗</span>
                </a>
                <a className="contact-page-link" href="/contact">
                  Open the full contact page <span>↗</span>
                </a>
              </div>
            </FadeInUp>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
