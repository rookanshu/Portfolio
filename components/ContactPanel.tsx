'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import LiveClock from './LiveClock';

const TOPICS = ['Internship role', 'Software project', 'Technical collaboration'] as const;

export default function ContactPanel() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('Internship role');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const githubUrl = 'https://github.com/rookanshu/';

  const copyGithub = () => {
    navigator.clipboard?.writeText(githubUrl).catch(() => {});
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 2000);
  };

  const copyBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = [
      `Topic: ${topic}`,
      `From: ${name.trim() || 'Anonymous'}`,
      `Note: ${note.trim() || 'Interested in connecting regarding engineering work.'}`,
      `Via: https://himanshu-bhandari-portfolio.vercel.app/`,
    ].join('\n');
    navigator.clipboard?.writeText(formatted).catch(() => {});
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 2600);
  };

  return (
    <div className="contact-interactive-grid">
      <div className="contact-meta-card">
        <div className="contact-meta-row">
          <span>Location</span>
          <strong>Phagwara, Punjab · India</strong>
        </div>
        <div className="contact-meta-row">
          <span>Local time</span>
          <LiveClock />
        </div>
        <div className="contact-meta-row">
          <span>Availability</span>
          <strong className="contact-avail-text">Open for internships & SWE roles</strong>
        </div>
        <div className="contact-meta-row">
          <span>GitHub</span>
          <button type="button" className="contact-copy-btn" onClick={copyGithub}>
            {copiedUrl ? 'Copied ✓' : 'rookanshu ⧉'}
          </button>
        </div>
      </div>

      <form className="contact-brief-form" onSubmit={copyBrief}>
        <div className="brief-head">
          <span>Quick inquiry brief</span>
          <small>Copies formatted message to clipboard</small>
        </div>

        <div className="brief-topics" role="radiogroup" aria-label="Inquiry topic">
          {TOPICS.map((item) => (
            <button
              key={item}
              type="button"
              className={topic === item ? 'active' : ''}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name or team"
          aria-label="Your name or team"
        />
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Share a quick note about the role, project, or problem..."
          aria-label="Message note"
        />
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="contact-page-primary"
        >
          {copiedBrief ? 'Brief copied to clipboard ✓' : 'Copy formatted brief ⧉'}
        </motion.button>
      </form>
    </div>
  );
}
