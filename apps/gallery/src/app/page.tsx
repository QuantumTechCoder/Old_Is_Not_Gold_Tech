'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { registerCredsWidget } from '@oing/shared-creds';

interface ChaosCard {
  slug: string;
  appName: string;
  era: string;
  icon: ReactNode;
  category: 'Auth & Passwords' | 'Broken UX' | 'Email & 2FA';
  mode: 'Sign-Up Chaos' | 'Uses Creds' | 'Sends Email OTP' | 'Sends Email';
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
  {
    slug: 'catch22-otp',
    appName: 'SecureAuth99',
    era: 'Circa 2019',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </svg>
    ),
    category: 'Email & 2FA',
    mode: 'Sends Email OTP',
    title: 'The Catch-22 OTP Loop',
    description:
      'Sign in with Creds, receive a 6-digit OTP in OldMail, enter the exact code—and get told your session expired so you must log in again.',
  },
  {
    slug: 'plaintext-reminder',
    appName: 'ChirpBox',
    era: 'Circa 2011',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    category: 'Email & 2FA',
    mode: 'Sends Email',
    title: 'Plaintext Password Reminder',
    description:
      'Forgot your password? Enter your Creds email and receive your actual unencrypted password in OldMail with a polite note not to share it.',
  },
  {
    slug: 'impossible-unsubscribe',
    appName: 'MailChomp',
    era: 'Circa 2016',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </svg>
    ),
    category: 'Broken UX',
    mode: 'Uses Creds',
    title: 'The Impossible Unsubscribe',
    description:
      'Click Unsubscribe, sign in with Creds, get told your account does not exist, and create one to unsubscribe—subscribing you to 4 new lists.',
  },
  {
    slug: 'y2k-phone-slider',
    appName: 'RetroBook',
    era: 'Circa 1999',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
    category: 'Broken UX',
    mode: 'Uses Creds',
    title: 'Y2K Year & Phone Slider Hell',
    description:
      'Enter a 2-digit birth year (00 becomes 1900, making you 126 years old) and drag a 10-digit range slider to pick your phone number.',
  },
];

const CATEGORIES = ['All', 'Auth & Passwords', 'Broken UX', 'Email & 2FA'] as const;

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
                  sim.mode === 'Sign-Up Chaos' ? 'mode-signup' : 'mode-creds'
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
          <strong>Wave 2 Live:</strong> All 8 classic pre-AI exhibits playable
          now — including live OldMail OTP &amp; password reminder disasters.
        </span>
      </div>
    </div>
  );
}
