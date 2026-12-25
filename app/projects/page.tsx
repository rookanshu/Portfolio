import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProjectSection from '../../components/ProjectSection';

export const metadata = {
  title: 'Projects — Himanshu Bhandari',
  description: 'Complete repository archive and case notes by Himanshu Bhandari.',
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="subpage-main">
        <div className="section-pad subpage-compact-top">
          <Link className="back-link subpage-back" href="/#intro">
            ← Back to the notebook
          </Link>
        </div>
        <ProjectSection />
      </main>
      <Footer />
    </>
  );
}
