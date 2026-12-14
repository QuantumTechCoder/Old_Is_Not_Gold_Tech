---
title: "I Built a Playable Museum of Pre-AI Tech Fails (And Made React, Next.js, and Vue Share One Brain)"
published: false
description: "Before AI hallucinated, software just broke in ways that felt personal. Play 4 iconic pre-AI bugs live at oldisnotgold-tech.pages.dev."
tags: webdev, javascript, react, vue
cover_image: ./assets/cover.jpg
---

Everyone talks about AI hallucinations in 2026.

Let's not forget the golden era *before* AI—when deterministic, hand-crafted backend code still managed to produce bugs so absurd they felt like a personal attack.

I built **[Old Is Not Gold Tech](https://oldisnotgold-tech.pages.dev)**, a playable museum where you can experience those infamous pre-AI software disasters firsthand—with fictionalized parody brands so no real company gets roasted.

![Old Is Not Gold Tech Landing Page](./assets/landing.png)

## 4 Classic Disasters You Can Play Right Now

In **Wave 1**, you can step into four authentic-looking web apps until the exact moment everything goes sideways:

### 1. BloxForge — The Shared Password Leak
You try to create a brand-new account. You type a username, pick a password, and hit **Sign Up**.

The server responds:
> `THIS PASSWORD IS ALREADY USED BY THE USER WITH USERNAME "albert"`

Congratulations—by trying to register, you just discovered Albert's password.

![BloxForge Password Leak](./assets/sim-password-leak.png)

### 2. PinBoardr — The Miswired Age Check
A clean onboarding modal asks one simple question: *"Enter your age:"*

You type `25` and click **Continue**.

> `Sorry, email already taken by another user!`

Somewhere in 2015, a copy-pasted error handler decided your age was someone else's email address.

![PinBoardr Age Check Fail](./assets/sim-age-email.png)

### 3. FaceVault — Identity Roulette
This one is a **Sign-In Only** exhibit. You grab your auto-generated fake credentials from the **Creds** button in the top bar, paste them in, and hit **Log In**.

Your password is correct! And suddenly you are staring at **Albert Henderson's** private feed, messages, and HR notifications.

![FaceVault Identity Roulette](./assets/sim-identity-roulette.png)

### 4. Vaultly — Sisyphean Password Rules
You just want to set a password.
- *"Need at least 1 uppercase letter."*
- *"Needs at least 3 numbers."*
- *"Needs at least 8 characters."*
- *"Should be rememberable, so it should be less than 16 characters."*

Every time you fix one rule, a new contradictory rule appears—until attempt #20 locks you out for a full month.

![Vaultly Sisyphean Password Rules](./assets/sim-sisyphean.png)

---

## How React, Next.js, and Vue Share One Origin

Just for fun (and because each layer suited a different vibe), the site stitches three separate frameworks into a single static origin:

1. **`/`** is **React + Vite** (the dark-mode museum landing page).
2. **`/gallery/`** is a **Next.js static export** (`output: 'export'`) hosting the exhibit cards.
3. **`/sim/*`** is **Vue 3 + Vite** rendering each full-bleed interactive simulation.

The glue between them is a tiny zero-dependency Shadow DOM Web Component (`<chaos-creds-widget>`). On your first visit, it generates a readable, memorable fake identity (`username`, `email`, `password`) and persists it in **both `localStorage` and a 1-year cookie**. If one gets wiped, it self-heals from the other—so your identity survives hard reloads across React, Next.js, and Vue routes.

It also includes **OldMail**, a built-in Gmail-style inbox modal ready for upcoming Wave 2 exhibits that send live OTPs and plaintext password reminders.

![OldMail Inbox](./assets/oldmail-inbox.png)

---

## Try It Yourself

Jump into the chaos at **[oldisnotgold-tech.pages.dev](https://oldisnotgold-tech.pages.dev)** or check out the source on **[GitHub](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)**.

Wave 2 (featuring Catch-22 OTP loops, plaintext password emails, impossible unsubscribes, and Y2K phone sliders) is up next in **Part 2**.
