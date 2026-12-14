---
title: "Show DEV: Before AI Hallucinated, Software Just Broke Like This 💥"
published: false
description: "An interactive museum of pre-AI tech fails you can actually play at oldisnotgold-tech.pages.dev."
tags: showdev, webdev, javascript, react
cover_image: https://raw.githubusercontent.com/QuantumTechCoder/Old_Is_Not_Gold_Tech/main/devto/assets/cover.jpg
---

> 🚀 **Play Live:** **[https://oldisnotgold-tech.pages.dev](https://oldisnotgold-tech.pages.dev)**
> ⭐ **Source Code:** **[https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)** — **If this made you laugh, please drop a ⭐ on GitHub!**

Everyone talks about AI hallucinations in 2026. 🤖

Let's not forget the golden era *before* AI—when deterministic, hand-crafted backend code still managed to produce bugs so absurd they felt like a personal attack. 💀

I built **[Old Is Not Gold Tech](https://oldisnotgold-tech.pages.dev)**, a playable museum where you can experience those infamous pre-AI software disasters firsthand—with fictionalized parody brands so no real company gets roasted. 🔥

![Old Is Not Gold Tech Landing Page](https://raw.githubusercontent.com/QuantumTechCoder/Old_Is_Not_Gold_Tech/main/devto/assets/landing.png)

## 🕹️ 4 Exhibits Waiting Inside (No Spoilers!)

In **Wave 1**, you step into four normal-looking web apps. Everything feels clean and familiar—right up until you click submit:

1. 🧱 **BloxForge** — A classic game-platform sign-up page. Pick a password and see what the database accidentally confesses to you. 😳
2. 📌 **PinBoardr** — A sleek 3-step onboarding wizard that asks for your age... and reacts in a way no human could have predicted. 🤯
3. 🔐 **FaceVault** — Grab your saved **Creds** from the navbar, log in with your own password, and find out whose account you actually just opened. 👀
4. 🛡️ **Vaultly** — Just set a strong password. How hard could it be? *(Spoiler: the rules aren't done with you yet.)* 😭

![Chaos Gallery](https://raw.githubusercontent.com/QuantumTechCoder/Old_Is_Not_Gold_Tech/main/devto/assets/gallery.png)

## ⚡ How React, Next.js, and Vue Share One Origin

Just for fun (and because each layer suited a different vibe), the site stitches three separate frameworks into a single static origin:

1. ⚛️ **`/`** is **React + Vite** (the dark-mode museum landing page).
2. ▲ **`/gallery/`** is a **Next.js static export** (`output: 'export'`) hosting the exhibit cards.
3. 💚 **`/sim/*`** is **Vue 3 + Vite** rendering each full-bleed interactive simulation.

The glue between them is a tiny zero-dependency Shadow DOM Web Component (`<chaos-creds-widget>`). 🔑 On your first visit, it generates a readable, memorable fake identity (`username`, `email`, `password`) and persists it in **both `localStorage` and a 1-year cookie**. If one gets wiped, it self-heals from the other—so your identity survives hard reloads across React, Next.js, and Vue routes.

It also includes **OldMail** 📬, a built-in Gmail-style inbox modal ready for upcoming Wave 2 exhibits that send live OTPs and plaintext password reminders.

![OldMail Inbox](https://raw.githubusercontent.com/QuantumTechCoder/Old_Is_Not_Gold_Tech/main/devto/assets/oldmail-inbox.png)

---

## 🎯 Try Breaking Them Yourself!

Jump into the chaos at **[oldisnotgold-tech.pages.dev](https://oldisnotgold-tech.pages.dev)** or check out the code & drop a star on **[GitHub](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)** ⭐

Wave 2 (4 new disasters 😈) drops in **Part 2**—let me know in the comments which pre-AI bug made you lose your mind the most! 👇
