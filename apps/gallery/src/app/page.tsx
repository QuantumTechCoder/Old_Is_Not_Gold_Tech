'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { registerCredsWidget } from '@oing/shared-creds';

interface ChaosCard {
  slug: string;
  appName: string;
  era: string;
  icon: ReactNode;
  category: 'Auth & Passwords' | 'Broken UX';
  mode: 'Sign-Up Chaos' | 'Uses Creds';
  title: string;
  description: string;
}

const SIMULATIONS: ChaosCard[] = [
  {
    slug: 'password-leak',
    appName: 'BloxForge',
    era: 'Circa 2012',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
    category: 'Auth & Passwords',
    mode: 'Sign-Up Chaos',
    title: 'The Shared Password Leak',
    description:
      'Create a brand-new account and pick a password. If someone else already uses it, the server helpfully tells you their exact username.',
  },
  {
    slug: 'age-email-fail',
    appName: 'PinBoardr',
    era: 'Circa 2015',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 17v5" />
        <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
      </svg>
    ),
    category: 'Broken UX',
    mode: 'Sign-Up Chaos',
    title: 'The Miswired Age Check',
    description:
      'A sleek onboarding wizard asks for your age. Type 25 and discover your age is somehow an email address already taken by another user.',
  },
  {
    slug: 'identity-roulette',
    appName: 'FaceVault',
    era: 'Circa 2014',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    category: 'Auth & Passwords',
    mode: 'Uses Creds',
    title: 'Identity Roulette Login',
    description:
      'Sign in with your Creds username and password. The password is valid! Unfortunately, you are now logged in as Albert.',
  },
  {
    slug: 'sisyphean-password',
    appName: 'Vaultly',
    era: 'Circa 2018',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    category: 'Auth & Passwords',
    mode: 'Sign-Up Chaos',
    title: 'Sisyphean Password Rules',
    description:
      'Need 1 uppercase. Need 3 numbers. Need 8+ chars. Wait—must be under 16 chars to be rememberable. Try 20 times and get locked out for a month.',
  },
];

const CATEGORIES = ['All', 'Auth & Passwords', 'Broken UX'] as const;

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  useEffect(() => {
    registerCredsWidget();
  }, []);

  const visible =
    activeCategory === 'All'
      ? SIMULATIONS
      : SIMULATIONS.filter((s) => s.category === activeCategory);

  return (
    <div className="gallery-shell">
      <nav className="navbar">
        <div className="nav-left">
          <a className="brand" href="/">
            <span className="brand-dot" />
            <span>OldIsNotGold.tech</span>
          </a>
          <span className="nav-crumb">/ Chaos Gallery</span>
        </div>
        <chaos-creds-widget />
      </nav>

      <header className="header-block">
        <h1>Gallery of Pre-AI Chaos</h1>
        <p>
          Pick any exhibit below to launch an immersive simulation. For{' '}
          <strong>Uses Creds</strong> apps, grab your auto-saved identity from
          the <strong>Creds</strong> button in the top-right.
        </p>
      </header>

      <div className="filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="grid">
        {visible.map((sim) => (
          <a key={sim.slug} className="card" href={`/sim/${sim.slug}`}>
            <div className="card-top">
              <div className="app-badge">
                <div className="app-icon">{sim.icon}</div>
                <div>
                  <div className="app-name">{sim.appName}</div>
                  <div className="app-era">{sim.era}</div>
                </div>
              </div>
              <span
                className={`mode-pill ${
                  sim.mode === 'Uses Creds' ? 'mode-creds' : 'mode-signup'
                }`}
              >
                {sim.mode}
              </span>
            </div>
            <h2 className="card-title">{sim.title}</h2>
            <p className="card-desc">{sim.description}</p>
            <span className="card-cta">Launch simulation →</span>
          </a>
        ))}
      </section>

      <div className="coming-soon">
        <span>
          <strong>Wave 1 Live:</strong> 4 classic exhibits playable now. More
          pre-AI disasters (OTP loops, plaintext password emails, Y2K sliders)
          arriving in Part 2.
        </span>
      </div>
    </div>
  );
}
