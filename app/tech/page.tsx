import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SystemDiagram from '../../components/SystemDiagram';
import { technologies } from '../data/portfolio';

export const metadata = {
  title: 'Tech Stack — Himanshu Bhandari',
  description: 'Languages, frameworks, tools, and system architecture map.',
};

export default function TechPage() {
  return (
    <>
      <Header />
      <main className="section-pad subpage-main">
        <Link className="back-link subpage-back" href="/#systems">
          ← Back to the notebook
        </Link>
        <p className="eyebrow">03 / TECHNOLOGY MAP</p>
        <h1 className="subpage-title">Tools and systems.</h1>

        <div className="subpage-grid">
          <SystemDiagram />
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
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
