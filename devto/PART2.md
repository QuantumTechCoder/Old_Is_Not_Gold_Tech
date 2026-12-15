---
title: "Show DEV: Part 2 — Live OTP Loops, Plaintext Password Emails & Y2K Sliders Are Here! 📧💥"
published: false
description: "Wave 2 of Old Is Not Gold Tech adds 4 new playable pre-AI disasters wired straight into the built-in OldMail inbox."
tags: showdev, webdev, javascript, vue
cover_image: https://raw.githubusercontent.com/QuantumTechCoder/Old_Is_Not_Gold_Tech/main/devto/assets/cover-part2.jpg
---

> 🚀 **Play Live:** **[https://oldisnotgold-tech.pages.dev](https://oldisnotgold-tech.pages.dev)**
> ⭐ **Source Code:** **[https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)** — **If you enjoy the chaos, please drop a ⭐ on GitHub!**

Wave 1 of **Old Is Not Gold Tech** was just the warm-up. 🔥

Now **Wave 2** is live—and this time, the built-in **OldMail** inbox is actually receiving live emails from the simulations! 📬✨

![8-Card Chaos Gallery](https://raw.githubusercontent.com/QuantumTechCoder/Old_Is_Not_Gold_Tech/main/devto/assets/gallery.png)

## 😈 4 Brand-New Disasters (No Spoilers!)

All 4 new exhibits are live in the **Chaos Gallery** right now—grab your **Creds** from the top-right navbar and try surviving them yourself:

1. 🔐 **SecureAuth99** *(Email & 2FA)* — Log in with your Creds, grab your live 6-digit OTP from **OldMail**, type the exact code in… and see if the portal actually lets you in. 🫠
2. 🐦 **ChirpBox** *(Email & 2FA)* — Forgot your password? Enter your Creds email and check **OldMail** to see how 2011 handled "account recovery." 💀
3. 📧 **MailChomp** *(Broken UX)* — Just click **Unsubscribe** from 47 marketing digests. Surely it only takes one click, right? *Right?!* 😭
4. 📅 **RetroBook** *(Broken UX)* — Verify your 2-digit birth year and pick your 10-digit phone number using the most cursed input control ever shipped. 🎯

## 📬 How OldMail Works With Zero Backend

Everything on **[oldisnotgold-tech.pages.dev](https://oldisnotgold-tech.pages.dev)** is 100% static frontend—no servers, no APIs, no databases. ⚡

When **SecureAuth99** or **ChirpBox** "sends" you an email, `@oing/shared-creds` pushes the message into both `localStorage` and your 1-year cookie, then dispatches a `CustomEvent` so the **OldMail** badge lights up immediately across Next.js and Vue routes! 🧠

---

## 🎯 Ready to Lose Your Mind?

Play all **8 exhibits** live at **[oldisnotgold-tech.pages.dev](https://oldisnotgold-tech.pages.dev)** and please **[star the repo on GitHub](https://github.com/QuantumTechCoder/Old_Is_Not_Gold_Tech)** ⭐ if this brought back traumatic 2010s memories! 👇
