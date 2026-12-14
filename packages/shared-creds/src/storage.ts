export interface Creds {
  username: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface EmailMessage {
  id: string;
  from: string;
  fromName: string;
  subject: string;
  body: string;
  otpCode?: string;
  receivedAt: string;
  read: boolean;
}

const CREDS_KEY = 'oing_creds_v1';
const INBOX_KEY = 'oing_inbox_v1';
const COOKIE_MAX_AGE = 31536000; // 1 year

const ADJECTIVES = [
  'Pixel', 'Retro', 'Cosmic', 'Neon', 'Velvet', 'Turbo',
  'Sunny', 'Silent', 'Clever', 'Cobalt', 'Crisp', 'Lucky',
];

const NOUNS = [
  'Otter', 'Falcon', 'Panda', 'Comet', 'Badger', 'Tiger',
  'Waffle', 'Lantern', 'Cipher', 'Rocket', 'Mango', 'Gecko',
];

const PASS_WORDS = [
  'Coffee', 'Sunset', 'Guitar', 'Marble', 'Breeze', 'Canyon',
  'Planet', 'Pebble', 'Summit', 'Arcade', 'Velvet', 'Dynamo',
];

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateReadableCreds(): Creds {
  const adj = pick(ADJECTIVES);
  const noun = pick(NOUNS);
  const num = Math.floor(10 + Math.random() * 89); // 10..98
  const passWord1 = pick(ADJECTIVES);
  const passWord2 = pick(PASS_WORDS);
  const passNum = Math.floor(10 + Math.random() * 89);

  const username = `${adj.toLowerCase()}_${noun.toLowerCase()}_${num}`;
  const email = `${adj.toLowerCase()}.${noun.toLowerCase()}${num}@oldmail.lol`;
  const password = `${passWord1}${passWord2}!${passNum}`;

  return {
    username,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      try {
        return decodeURIComponent(trimmed.slice(prefix.length));
      } catch {
        return null;
      }
    }
  }
  return null;
}

function writeCookie(name: string, value: string): void {
  if (typeof document === 'undefined') return;
  const encoded = encodeURIComponent(value);
  document.cookie = `${name}=${encoded}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
}

function readLocal(key: string): string | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLocal(key: string, value: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore quota errors
  }
}

function emitEvent(name: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(name));
  }
}

function isValidCreds(obj: unknown): obj is Creds {
  if (!obj || typeof obj !== 'object') return false;
  const c = obj as Record<string, unknown>;
  return (
    typeof c.username === 'string' &&
    typeof c.email === 'string' &&
    typeof c.password === 'string'
  );
}

export function getCreds(): Creds {
  const rawLocal = readLocal(CREDS_KEY);
  const rawCookie = readCookie(CREDS_KEY);

  for (const raw of [rawLocal, rawCookie]) {
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (isValidCreds(parsed)) {
          // Re-sync both stores so if one was cleared, it self-heals
          const serialized = JSON.stringify(parsed);
          if (rawLocal !== serialized) writeLocal(CREDS_KEY, serialized);
          if (rawCookie !== serialized) writeCookie(CREDS_KEY, serialized);
          return parsed;
        }
      } catch {
        // Ignore corrupt JSON
      }
    }
  }

  const fresh = generateReadableCreds();
  const serialized = JSON.stringify(fresh);
  writeLocal(CREDS_KEY, serialized);
  writeCookie(CREDS_KEY, serialized);
  seedWelcomeInbox(fresh);
  return fresh;
}

export function regenerateCreds(): Creds {
  const fresh = generateReadableCreds();
  const serialized = JSON.stringify(fresh);
  writeLocal(CREDS_KEY, serialized);
  writeCookie(CREDS_KEY, serialized);
  seedWelcomeInbox(fresh);
  emitEvent('oing:creds-updated');
  return fresh;
}

function seedWelcomeInbox(creds: Creds): void {
  const welcome: EmailMessage = {
    id: `welcome-${Date.now()}`,
    from: 'welcome@oldmail.lol',
    fromName: 'OldMail Team',
    subject: 'Your Chaos Inbox is live',
    body: `Hey ${creds.username},\n\nYour disposable pre-AI identity is ready:\n• Email: ${creds.email}\n• Username: ${creds.username}\n\nWhenever a simulation sends an OTP or security email, it lands right here in this inbox.`,
    receivedAt: new Date().toISOString(),
    read: true,
  };
  const list = [welcome];
  const serialized = JSON.stringify(list);
  writeLocal(INBOX_KEY, serialized);
  writeCookie(INBOX_KEY, serialized);
  emitEvent('oing:inbox-updated');
}

export function getInbox(): EmailMessage[] {
  const rawLocal = readLocal(INBOX_KEY);
  const rawCookie = readCookie(INBOX_KEY);

  for (const raw of [rawLocal, rawCookie]) {
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const serialized = JSON.stringify(parsed);
          if (rawLocal !== serialized) writeLocal(INBOX_KEY, serialized);
          if (rawCookie !== serialized) writeCookie(INBOX_KEY, serialized);
          return parsed;
        }
      } catch {
        // Ignore corrupt JSON
      }
    }
  }

  const creds = getCreds();
  const rawAfter = readLocal(INBOX_KEY);
  if (rawAfter) {
    try {
      return JSON.parse(rawAfter);
    } catch {
      return [];
    }
  }
  seedWelcomeInbox(creds);
  return getInbox();
}

export function pushEmail(
  msg: Omit<EmailMessage, 'id' | 'receivedAt' | 'read'>
): EmailMessage {
  const inbox = getInbox();
  const entry: EmailMessage = {
    ...msg,
    id: `mail-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    receivedAt: new Date().toISOString(),
    read: false,
  };
  const updated = [entry, ...inbox].slice(0, 25);
  const serialized = JSON.stringify(updated);
  writeLocal(INBOX_KEY, serialized);
  writeCookie(INBOX_KEY, serialized);
  emitEvent('oing:inbox-updated');
  return entry;
}

export function markEmailRead(id: string): void {
  const inbox = getInbox();
  const updated = inbox.map((m) => (m.id === id ? { ...m, read: true } : m));
  const serialized = JSON.stringify(updated);
  writeLocal(INBOX_KEY, serialized);
  writeCookie(INBOX_KEY, serialized);
  emitEvent('oing:inbox-updated');
}

export function clearInbox(): void {
  const creds = getCreds();
  seedWelcomeInbox(creds);
}
