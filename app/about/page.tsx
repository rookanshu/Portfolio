import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import educationHistory from '../data/education.json';
import skillsData from '../data/skills.json';

export const metadata = {
  title: 'About — Himanshu Bhandari',
  description: 'Academic background and engineering profile of Himanshu Bhandari.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="section-pad subpage-main">
        <Link className="back-link subpage-back" href="/#about">
          ← Back to the notebook
        </Link>
        <p className="eyebrow">06 / ABOUT DOSSIER</p>
        <h1 className="subpage-title">About Himanshu.</h1>
        <p className="about-lede subpage-lede">
          B.Tech Computer Science and Engineering student at Lovely Professional University, focused on readable systems,
          explicit state, and maintainable software.
        </p>

        <div className="subpage-grid">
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

          <div className="subpage-card">
            <span className="edu-timeline-label">Working Strengths</span>
            <div className="tags">
              {skillsData.softSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <Link className="text-link" href="/#work">
              Explore selected work <span>↗</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
