import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ContactPanel from '../../components/ContactPanel';

export const metadata = {
  title: 'Contact — Himanshu Bhandari',
  description: 'Contact Himanshu Bhandari for software development opportunities and technical projects.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="contact-page">
        <div className="contact-page-grid" aria-hidden="true" />
        <div className="contact-page-inner">
          <Link className="back-link" href="/#intro">
            ← Back to the notebook
          </Link>
          <p className="eyebrow">CONTACT / OPEN CHANNEL</p>
          <h1>
            Let’s make
            <br />
            <em>something useful.</em>
          </h1>
          <p className="contact-page-lede">
            For internships, software development opportunities, and technical projects where the reasoning matters.
          </p>

          <ContactPanel />

          <div className="contact-page-actions">
            <a
              className="contact-page-primary"
              href="https://github.com/rookanshu/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub / rookanshu <span>↗</span>
            </a>
            <span className="contact-page-status">
              <i /> Available for the next useful problem
            </span>
          </div>

          <div className="contact-page-footer">
            <span>Himanshu Bhandari</span>
            <span>B.Tech CSE / LPU / 2028</span>
            <Link href="/#work">Explore selected work ↑</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
