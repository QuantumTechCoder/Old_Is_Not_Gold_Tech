import {
  Creds,
  EmailMessage,
  getCreds,
  getInbox,
  markEmailRead,
  regenerateCreds,
} from './storage';

const TEMPLATE_CSS = `
  :host {
    display: inline-flex;
    align-items: center;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  .creds-trigger {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(24, 24, 27, 0.85);
    color: #f4f4f5;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.18s ease;
    backdrop-filter: blur(10px);
  }

  .creds-trigger:hover {
    border-color: rgba(168, 85, 247, 0.65);
    background: rgba(39, 39, 42, 0.95);
    transform: translateY(-1px);
  }

  .unread-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 999px;
    background: #ef4444;
    color: #fff;
    font-size: 11px;
    font-weight: 700;
  }

  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 99990;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    animation: fadeIn 0.15s ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .creds-modal {
    width: 100%;
    max-width: 440px;
    background: #111115;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 18px;
    padding: 22px;
    color: #f4f4f5;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

  .modal-title {
    font-size: 17px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .close-btn {
    background: rgba(255, 255, 255, 0.06);
    border: none;
    color: #a1a1aa;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.14);
    color: #fff;
  }

  .helper-note {
    font-size: 12.5px;
    color: #a1a1aa;
    line-height: 1.45;
    margin: 0 0 16px 0;
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(168, 85, 247, 0.08);
    border: 1px solid rgba(168, 85, 247, 0.2);
  }

  .field-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    background: #18181d;
    border: 1px solid rgba(255, 255, 255, 0.08);
    margin-bottom: 10px;
  }

  .field-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #71717a;
    margin-bottom: 2px;
  }

  .field-val {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13.5px;
    color: #fafafa;
    word-break: break-all;
  }

  .copy-btn {
    flex-shrink: 0;
    padding: 6px 10px;
    border-radius: 7px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: #27272f;
    color: #e4e4e7;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  .copy-btn:hover {
    background: #3f3f46;
  }

  .modal-actions {
    display: flex;
    gap: 10px;
    margin-top: 16px;
  }

  .btn-secondary {
    flex: 1;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: #1c1c22;
    color: #e4e4e7;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-secondary:hover {
    background: #27272f;
  }

  .btn-primary {
    flex: 1.2;
    padding: 10px 14px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  .btn-primary:hover {
    filter: brightness(1.1);
  }

  /* Gmail-style Inbox Modal */
  .mail-modal {
    width: 100%;
    max-width: 880px;
    height: min(620px, 88vh);
    background: #ffffff;
    color: #1f1f1f;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.7);
  }

  .mail-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 18px;
    background: #f6f8fc;
    border-bottom: 1px solid #e5e7eb;
    gap: 12px;
  }

  .mail-brand {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 17px;
    font-weight: 700;
    color: #1f2937;
  }

  .mail-brand-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 7px;
    background: linear-gradient(135deg, #ea4335, #fbbc05);
    color: #fff;
    font-weight: 800;
    font-size: 14px;
  }

  .mail-search {
    flex: 1;
    max-width: 420px;
    background: #eaf1fb;
    border-radius: 999px;
    padding: 8px 16px;
    font-size: 13px;
    color: #4b5563;
    border: none;
    outline: none;
  }

  .mail-top-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mail-icon-btn {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    background: #fff;
    color: #374151;
    font-size: 12.5px;
    font-weight: 600;
    cursor: pointer;
  }

  .mail-icon-btn:hover {
    background: #f3f4f6;
  }

  .mail-body {
    flex: 1;
    display: grid;
    grid-template-columns: 190px 1fr;
    min-height: 0;
  }

  @media (max-width: 680px) {
    .mail-body {
      grid-template-columns: 1fr;
    }
    .mail-sidebar {
      display: none;
    }
  }

  .mail-sidebar {
    background: #f6f8fc;
    border-right: 1px solid #e5e7eb;
    padding: 14px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .mail-nav-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 9px 14px;
    border-radius: 999px;
    font-size: 13.5px;
    font-weight: 600;
    color: #374151;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
  }

  .mail-nav-item.active {
    background: #d3e3fd;
    color: #001d35;
  }

  .mail-address-pill {
    margin-top: auto;
    padding: 10px;
    border-radius: 10px;
    background: #eaf1fb;
    font-size: 11.5px;
    color: #374151;
    word-break: break-all;
  }

  .mail-main {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    background: #ffffff;
  }

  .mail-loading {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .skeleton-bar {
    height: 46px;
    border-radius: 8px;
    background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
    background-size: 200% 100%;
    animation: shimmer 1.1s infinite;
  }

  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  .mail-list {
    overflow-y: auto;
    flex: 1;
  }

  .mail-row {
    display: grid;
    grid-template-columns: 140px 1fr auto;
    align-items: center;
    gap: 12px;
    padding: 12px 18px;
    border-bottom: 1px solid #f1f5f9;
    cursor: pointer;
    font-size: 13.5px;
    background: #fff;
  }

  .mail-row:hover {
    background: #f8fafc;
    box-shadow: inset 2px 0 0 #2563eb;
  }

  .mail-row.unread {
    background: #f2f6fc;
    font-weight: 700;
  }

  .mail-sender {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mail-subject {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #1f2937;
  }

  .mail-snippet {
    font-weight: 400;
    color: #6b7280;
  }

  .mail-time {
    font-size: 12px;
    color: #6b7280;
    white-space: nowrap;
  }

  .mail-reader {
    padding: 20px 24px;
    overflow-y: auto;
    flex: 1;
  }

  .mail-back {
    background: none;
    border: none;
    color: #2563eb;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
    margin-bottom: 14px;
  }

  .mail-reader-subject {
    font-size: 20px;
    font-weight: 700;
    margin: 0 0 8px 0;
    color: #111827;
  }

  .mail-reader-meta {
    font-size: 12.5px;
    color: #6b7280;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e7eb;
  }

  .mail-reader-body {
    font-size: 14px;
    line-height: 1.65;
    color: #1f2937;
    white-space: pre-wrap;
  }

  .otp-box {
    margin-top: 16px;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 10px;
    background: #eff6ff;
    border: 1px dashed #3b82f6;
  }

  .otp-code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.16em;
    color: #1d4ed8;
  }
`;

const BaseHTMLElement = (
  typeof HTMLElement !== 'undefined' ? HTMLElement : class {}
) as typeof HTMLElement;

export class ChaosCredsWidget extends BaseHTMLElement {
  private creds: Creds | null = null;
  private inbox: EmailMessage[] = [];
  private showCreds = false;
  private showMail = false;
  private mailLoading = false;
  private selectedMailId: string | null = null;
  private copiedField: string | null = null;
  private shadow: ShadowRoot;
  private portalHost: HTMLDivElement | null = null;
  private portalShadow: ShadowRoot | null = null;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    this.ensurePortal();
    this.syncState();
    window.addEventListener('oing:creds-updated', this.handleSync);
    window.addEventListener('oing:inbox-updated', this.handleSync);
    window.addEventListener('oing:open-mail', this.handleOpenMailEvent);
    window.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback(): void {
    window.removeEventListener('oing:creds-updated', this.handleSync);
    window.removeEventListener('oing:inbox-updated', this.handleSync);
    window.removeEventListener('oing:open-mail', this.handleOpenMailEvent);
    window.removeEventListener('keydown', this.handleKeyDown);
    if (this.portalHost && this.portalHost.parentNode) {
      this.portalHost.parentNode.removeChild(this.portalHost);
    }
    this.portalHost = null;
    this.portalShadow = null;
  }

  private ensurePortal(): void {
    if (typeof document === 'undefined' || this.portalHost) return;
    const host = document.createElement('div');
    host.setAttribute('data-oing-portal', 'true');
    document.body.appendChild(host);
    this.portalHost = host;
    this.portalShadow = host.attachShadow({ mode: 'open' });
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && (this.showCreds || this.showMail)) {
      this.closeAll();
    }
  };

  private handleSync = (): void => {
    this.syncState();
  };

  private handleOpenMailEvent = (): void => {
    this.openMailModal();
  };

  private syncState(): void {
    this.creds = getCreds();
    this.inbox = getInbox();
    this.render();
  }

  private openCredsModal(): void {
    this.showCreds = true;
    this.showMail = false;
    this.render();
  }

  private openMailModal(): void {
    this.showCreds = false;
    this.showMail = true;
    this.selectedMailId = null;
    this.mailLoading = true;
    this.render();
    setTimeout(() => {
      this.mailLoading = false;
      this.inbox = getInbox();
      this.render();
    }, 550);
  }

  private closeAll(): void {
    this.showCreds = false;
    this.showMail = false;
    this.selectedMailId = null;
    this.render();
  }

  private async copyText(label: string, val: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(val);
      this.copiedField = label;
      this.render();
      setTimeout(() => {
        this.copiedField = null;
        this.render();
      }, 1400);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  private formatTime(iso: string): string {
    try {
      return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  private render(): void {
    if (!this.creds) return;
    const unreadCount = this.inbox.filter((m) => !m.read).length;
    const selectedMail = this.selectedMailId
      ? this.inbox.find((m) => m.id === this.selectedMailId) ?? null
      : null;

    this.shadow.innerHTML = `
      <style>${TEMPLATE_CSS}</style>
      <button class="creds-trigger" id="trigger-creds" type="button" title="View your persistent fake credentials &amp; inbox">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
        <span>Creds</span>
        ${unreadCount > 0 ? `<span class="unread-dot">${unreadCount}</span>` : ''}
      </button>
    `;

    this.ensurePortal();
    if (this.portalShadow) {
      this.portalShadow.innerHTML = `
        <style>${TEMPLATE_CSS}</style>
        ${
          this.showCreds
            ? `
          <div class="backdrop" id="backdrop">
            <div class="creds-modal" role="dialog" aria-label="Your Chaos Credentials">
              <div class="modal-header">
                <div class="modal-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <span>Your Saved Identity</span>
                </div>
                <button class="close-btn" id="close-modal" type="button" aria-label="Close">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              </div>
              <p class="helper-note">
                Persisted in cookies &amp; localStorage across hard reloads.
                Use these for <strong>Sign-In only</strong> simulations (not Sign-Up).
              </p>
              <div class="field-row">
                <div>
                  <div class="field-label">Username</div>
                  <div class="field-val">${this.escape(this.creds.username)}</div>
                </div>
                <button class="copy-btn" data-copy="username" type="button">
                  ${this.copiedField === 'username' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div class="field-row">
                <div>
                  <div class="field-label">Email</div>
                  <div class="field-val">${this.escape(this.creds.email)}</div>
                </div>
                <button class="copy-btn" data-copy="email" type="button">
                  ${this.copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div class="field-row">
                <div>
                  <div class="field-label">Password</div>
                  <div class="field-val">${this.escape(this.creds.password)}</div>
                </div>
                <button class="copy-btn" data-copy="password" type="button">
                  ${this.copiedField === 'password' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div class="modal-actions">
                <button class="btn-secondary" id="regen-btn" type="button">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:5px"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
                  New Identity
                </button>
                <button class="btn-primary" id="open-mail-btn" type="button">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>Open Email ${unreadCount > 0 ? `(${unreadCount})` : ''}</span>
                </button>
              </div>
            </div>
          </div>
        `
            : ''
        }

        ${
          this.showMail
            ? `
          <div class="backdrop" id="backdrop">
            <div class="mail-modal" role="dialog" aria-label="OldMail Inbox">
              <div class="mail-topbar">
                <div class="mail-brand">
                  <span class="mail-brand-badge">M</span>
                  <span>OldMail</span>
                </div>
                <input class="mail-search" type="text" readonly value="in:inbox ${this.escape(this.creds.email)}" />
                <div class="mail-top-actions">
                  <button class="mail-icon-btn" id="refresh-mail" type="button">Refresh</button>
                  <button class="mail-icon-btn" id="close-modal" type="button">Close</button>
                </div>
              </div>
              <div class="mail-body">
                <div class="mail-sidebar">
                  <button class="mail-nav-item active" type="button">
                    <span>Inbox</span>
                    <span>${this.inbox.length}</span>
                  </button>
                  <button class="mail-nav-item" type="button">Starred</button>
                  <button class="mail-nav-item" type="button">Sent</button>
                  <div class="mail-address-pill">
                    Signed in as<br /><strong>${this.escape(this.creds.email)}</strong>
                  </div>
                </div>
                <div class="mail-main">
                  ${
                    this.mailLoading
                      ? `
                    <div class="mail-loading">
                      <div class="skeleton-bar"></div>
                      <div class="skeleton-bar"></div>
                      <div class="skeleton-bar"></div>
                    </div>
                  `
                      : selectedMail
                      ? `
                    <div class="mail-reader">
                      <button class="mail-back" id="mail-back" type="button">← Back to Inbox</button>
                      <h2 class="mail-reader-subject">${this.escape(selectedMail.subject)}</h2>
                      <div class="mail-reader-meta">
                        From: <strong>${this.escape(selectedMail.fromName)}</strong> &lt;${this.escape(selectedMail.from)}&gt; · ${this.formatTime(selectedMail.receivedAt)}
                      </div>
                      <div class="mail-reader-body">${this.escape(selectedMail.body)}</div>
                      ${
                        selectedMail.otpCode
                          ? `
                        <div class="otp-box">
                          <span class="otp-code">${this.escape(selectedMail.otpCode)}</span>
                          <button class="copy-btn" data-copy="otp" type="button">
                            ${this.copiedField === 'otp' ? 'Copied' : 'Copy OTP'}
                          </button>
                        </div>
                      `
                          : ''
                      }
                    </div>
                  `
                      : `
                    <div class="mail-list">
                      ${this.inbox
                        .map(
                          (m) => `
                        <div class="mail-row ${m.read ? '' : 'unread'}" data-mail-id="${this.escape(m.id)}">
                          <div class="mail-sender">${this.escape(m.fromName)}</div>
                          <div class="mail-subject">
                            ${this.escape(m.subject)}
                            <span class="mail-snippet"> — ${this.escape(m.body.replace(/\s+/g, ' ').slice(0, 55))}</span>
                          </div>
                          <div class="mail-time">${this.formatTime(m.receivedAt)}</div>
                        </div>
                      `
                        )
                        .join('')}
                    </div>
                  `
                  }
                </div>
              </div>
            </div>
          </div>
        `
            : ''
        }
      `;
    }

    this.bindEvents(selectedMail);
  }

  private bindEvents(selectedMail: EmailMessage | null): void {
    this.shadow.getElementById('trigger-creds')?.addEventListener('click', () => {
      this.openCredsModal();
    });

    const portal = this.portalShadow;
    if (!portal) return;

    portal.getElementById('close-modal')?.addEventListener('click', () => {
      this.closeAll();
    });

    portal.getElementById('backdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement)?.id === 'backdrop') {
        this.closeAll();
      }
    });

    portal.getElementById('regen-btn')?.addEventListener('click', () => {
      this.creds = regenerateCreds();
      this.inbox = getInbox();
      this.render();
    });

    portal.getElementById('open-mail-btn')?.addEventListener('click', () => {
      this.openMailModal();
    });

    portal.getElementById('refresh-mail')?.addEventListener('click', () => {
      this.openMailModal();
    });

    portal.getElementById('mail-back')?.addEventListener('click', () => {
      this.selectedMailId = null;
      this.render();
    });

    portal.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-copy');
        if (!key || !this.creds) return;
        if (key === 'username') this.copyText('username', this.creds.username);
        if (key === 'email') this.copyText('email', this.creds.email);
        if (key === 'password') this.copyText('password', this.creds.password);
        if (key === 'otp' && selectedMail?.otpCode) this.copyText('otp', selectedMail.otpCode);
      });
    });

    portal.querySelectorAll('[data-mail-id]').forEach((row) => {
      row.addEventListener('click', () => {
        const id = row.getAttribute('data-mail-id');
        if (!id) return;
        markEmailRead(id);
        this.inbox = getInbox();
        this.selectedMailId = id;
        this.render();
      });
    });
  }

  private escape(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

export function registerCredsWidget(): void {
  if (typeof window !== 'undefined' && !customElements.get('chaos-creds-widget')) {
    customElements.define('chaos-creds-widget', ChaosCredsWidget);
  }
}
