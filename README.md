<div align="center">
  <img src="devto/assets/cover.jpg" alt="Old Is Not Gold Tech Cover" width="100%" />

  # Old Is Not Gold Tech

  **Before AI hallucinated, software broke in ways that felt personal.**

  An interactive, playable museum of legendary pre-AI era tech fails — zero real companies named.

  ### [**Play Live: oldisnotgold-tech.pages.dev**](https://oldisnotgold-tech.pages.dev) · [**GitHub Repo (Please Star!)**](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)

  > If this made you laugh, **[star the repo on GitHub](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)** — it helps more devs find the chaos!

</div>

---

## What is this?

Remember when signing up for a website meant accidentally discovering someone else's password, entering your age only to be told your email was taken, or getting locked out for a month because your password couldn't simultaneously be over 8 characters and under 16?

**Old Is Not Gold Tech** recreates those infamous pre-AI software blunders as authentic, playable web apps.

![Landing Page](devto/assets/landing.png)

## Wave 1 Exhibits (Playable Now)

| Exhibit | Parody App | The Chaos |
| :--- | :--- | :--- |
| **The Shared Password Leak** | **BloxForge** | Create a new account. If someone else picked your password, the server helpfully tells you their exact username. |
| **The Miswired Age Check** | **PinBoardr** | A sleek onboarding wizard asks for your age. Enter `25` and get told your email is already taken by another user. |
| **Identity Roulette Login** | **FaceVault** | Sign in with your own saved credentials. The password is valid—welcome, Albert! |
| **Sisyphean Password Rules** | **Vaultly** | Endless contradictory password rules that shift after every click until attempt #20 locks you out for a month. |

<p align="center">
  <img src="devto/assets/gallery.png" alt="Chaos Gallery" width="49%" />
  <img src="devto/assets/sim-password-leak.png" alt="BloxForge Password Leak" width="49%" />
</p>

<p align="center">
  <img src="devto/assets/sim-age-email.png" alt="PinBoardr Age Check Fail" width="49%" />
  <img src="devto/assets/sim-identity-roulette.png" alt="FaceVault Identity Roulette" width="49%" />
</p>

## Persistent Creds & OldMail Inbox

Every visitor gets a readable, memorable fake identity (`username`, `email`, `password`) auto-saved in both `localStorage` and a 1-year cookie—so it survives hard reloads (`Ctrl+Shift+R`) across every exhibit.

- **Creds Modal**: Copy your saved identity with one click or generate a fresh one anytime.
- **OldMail Inbox**: A built-in Gmail-style webmail client where verification emails and OTPs land live.

<p align="center">
  <img src="devto/assets/creds-modal.png" alt="Creds Modal" width="49%" />
  <img src="devto/assets/oldmail-inbox.png" alt="OldMail Inbox" width="49%" />
</p>

## Under the Hood

Three frontend frameworks running seamlessly on a single static origin:

- **`/` (`apps/landing`)** — **React 19 + Vite** dark-mode museum landing page
- **`/gallery` (`apps/gallery`)** — **Next.js 15** static export powering the Chaos Gallery
- **`/sim/*` (`apps/sims`)** — **Vue 3 + Vite** powering the full-bleed interactive simulations
- **`packages/shared-creds`** — Framework-agnostic Shadow DOM Web Component (`<chaos-creds-widget>`) + dual cookie/localStorage persistence

## Local Development (For Contributors)

```bash
npm install
npm run build
npm test
node scripts/preview-server.mjs
```

Open `http://127.0.0.1:4173/` to explore the full unified build locally.
