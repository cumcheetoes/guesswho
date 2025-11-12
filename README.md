# 🎭 Guess Who — Created by Afnan

**Live Demo:** https://guesswhoafnan.pages.dev/
**GitHub Repository:** https://github.com/cumcheetoes/guesswho

---

## 🧩 Overview
**Guess Who** is a real-time, cross-platform party game for 3–10 players.  
Everyone gets the same secret word — except one imposter who must blend in!  
Built with Firebase Realtime Database for live, synchronized gameplay on both **mobile** and **desktop**.

---

## 🚀 Features
- 🧠 **Online Multiplayer:** Create rooms and invite friends using shareable links.  
- 👑 **Host Control:** Only the creator can start rounds, reset, or kick players.  
- 🔗 **Smart Share Links:** `?room=ABCDE` auto-opens and pre-fills the room.  
- 🧑‍🤝‍🧑 **Realtime Player List:** See players join or leave instantly.  
- 📱 **Pass & Play Mode:** For offline local play.  
- ✨ **Modern UI:** Clean logo, animations, and responsive layout.  
- 🛡️ **Firebase Backend:** Fast and serverless realtime updates.

---

## 🛠️ Tech Stack
| Layer | Technology |
|--------|-------------|
| Frontend | HTML, CSS, JavaScript |
| Realtime Sync | Firebase Realtime Database |
| Hosting | Cloudflare Pages |
| Design | Google Fonts (Bebas Neue), custom CSS animations |

---

## 🧰 Installation & Local Run
 You can play the game online at 👉 https://guesswhoafnan.pages.dev/

 If you’d like to explore or modify the code locally:
 1. Download or clone this repository
    ```bash
   git clone https://github.com/cumcheetoes/guesswho.git
2. Open the folder in Visual Studio Code.

3. Run using the Live Server extension or any static server

4. The game will open in your browser at
   http://localhost:5500 (or whichever port Live Server uses).

The local version automatically connects to Firebase using the included configuration,
so you can test online functionality between multiple tabs or devices.

---

   🌐 Deployment

Deployed via Cloudflare Pages
👉 https://guesswhoafnan.pages.dev/

Steps to redeploy:

1. Go to https://pages.cloudflare.com

2. Click “Upload Assets”

3. Drag and drop your project folder

4. Cloudflare automatically publishes and secures the site with HTTPS

💡 What I Learned

*Building a real-time multiplayer architecture with Firebase Realtime DB.

*Implementing host-only permissions and room authority logic.

*Creating deep links for sharing and joining rooms seamlessly.

*Designing a responsive, mobile-friendly interface.

*Deploying a static web app with Cloudflare Pages.

🪪 License

This project is licensed under the MIT License