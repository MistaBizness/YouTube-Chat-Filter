# YouTube-Chat-Filter
**A lightweight Firefox extension to hide spam messages in YouTube live chats.**

![Extension Icon](icon.png)

---

## 🚀 Features

- **Real-time spam filtering** in YouTube live chats  
- **Hides messages** containing blacklisted keywords (e.g., scam promotions)  
- **No performance impact** — uses efficient `MutationObserver`  
- **One-click enable** via popup  
- **Works on all YouTube live streams** (`youtube.com/watch`, `live_chat`)  
- **Open source & privacy-friendly** — no tracking, no data collection  

---

## 📦 Installation (Firefox)

1. **Download** this repo as a ZIP or clone it:
   ```bash
   git clone https://github.com/yourusername/youtube-chat-filter.git

Open Firefox → go to about:debugging#/runtime/this-firefox
Click "Load Temporary Add-on"
Select the manifest.json file from the extension folder
Done! The filter will activate on any YouTube live stream.

Tip: For permanent install, pack it as .xpi using web-ext build (see below).
 How It WorksThe extension injects content.js into YouTube live pages.
It watches the chat using MutationObserver.
Any new message containing a blacklisted keyword is instantly hidden.
You enable optional permissions via the popup button (required for content injection).

 CustomizationAdd or Remove KeywordsEdit the KEYWORDS array in content.js:js

const KEYWORDS = [
  "SIGN UP",
  "free crypto",
  "claim now"
].map(k => k.toLowerCase());

The filter is case-insensitive.
 Files OverviewFile
Purpose
manifest.json
Extension metadata & permissions
content.js
Main logic: observes and filters chat
popup.html
One-click permission request
background.js
Auto-requests permissions on install
icon.png
48x48 extension icon

 Development & PackagingUse Mozilla's `web-ext` tool:bash

# Install web-ext
npm install -g web-ext

# Build .xpi (signed package)
web-ext build

# Run in Firefox
web-ext run

 Known IssuesSome YouTube UI updates may briefly show spam before hiding.
Super Chat messages are filtered the same way (by design).

---


Happy filtering! 
```


