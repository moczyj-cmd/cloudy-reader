<img width="653" height="540" alt="Screenshot 2026-12-20 193111" src="https://github.com/user-attachments/assets/57b642b3-ab0b-4aaf-971d-98866a2da845" />
<img width="1036" height="883" alt="Screenshot 2026-12-20 200123" src="https://github.com/user-attachments/assets/b2b20155-3957-4642-8980-bd4917a0a6d1" />
<img width="1556" height="1197" alt="Screenshot 2026-12-20 194904" src="https://github.com/user-attachments/assets/3ecf6da0-830c-4b30-a6cb-0f919e5c3079" />
<img width="1112" height="881" alt="Pasted image (5)" src="https://github.com/user-attachments/assets/0c62e970-9cf4-4887-b6b0-f4ced00b054c" />
<img width="651" height="534" alt="Screenshot 2026-12-20 193333" src="https://github.com/user-attachments/assets/d1fc3aef-b9b4-4c7f-a740-c1015fa05046" />


# Cloudy Reader

**100% Local, Zero-Telemetry Visual Ergonomics, Typography Suite & Desk Utility for Chromium Browsers.**

Cloudy Reader is a Manifest V3 browser extension built to eliminate optical crowding, harsh screen glare, and reading fatigue across long study, research, and documentation sessions—without sending a single byte off your machine.

---

## Core Features

* **Typography Suite (20 Fonts + Custom Loadouts)**
  * **4 Curated Suites:** Power (*Source Sans 3, Noto Sans, Atkinson Hyperlegible Next, Ubuntu Sans, IBM Plex Sans*), Wellness (*Plus Jakarta Sans, Andika, Lexend, OpenDyslexic, Verdana*), Tech (*Cascadia Mono, Ubuntu Sans Mono, Fira Code, Source Code Pro, IBM Plex Mono*), and Scholar (*Source Serif 4, Literata, EB Garamond, Palatino, Lora*).
  * **Static Sets & Dual Auto-Match:** Save custom font/size/tint/theme loadouts, or enable Auto-Match to automatically switch typography and tint profiles based on whether a webpage is light or dark.
  * **Typography Controls:** **Kinetic Focus** (emoji-safe word-start anchoring), **Adaptive Contrast** (400 weight on light pages, 300 weight on dark pages to reduce pixel bleed), and a 3-slot **Font Size Matrix**.
* **Screen Tinting & Sensory Controls**
  * **Screen Tinting:** Adjustable `0–100%` Red, Amber, and Blackout overlays.
  * **Sensory Toggles:** Dark Mode Filter, 20-Minute Eye Calibration Timer, Default-Voice Text-to-Speech (highlight text → right-click → *Read Text Aloud*), and a 5-mode local Web Audio **Focus Tones** synthesizer (532Hz, 582Hz, Dual Chord, Brown Noise, Shimmer Pulse).
* **Atmosphere Lamp & Light Kitchen**
  * Full-spectrum environmental lighting presets (Green 525/545nm, Blue 460/480nm, Amber 2700K/660nm) plus a customizable multi-bay Light Kitchen with full-screen webpage mode.
* **Built-In Desk Utilities**
  * **Keyboard-Ready Calculator:** `eval()`-free local calculator with full keyboard input (`0–9`, `+`, `-`, `*`, `/`, `%`, `Enter`, `Backspace`, `C`/`Esc`), click/keyboard copy-to-clipboard, ARIA live announcements, and WCAG 2.1 AA contrast across all 6 UI themes.
  * **Agenda Notebook:** Up to 15 local tabs (2,000 characters each) with one-click Markdown (`.md`) export and live HUD pinning beneath the built-in date/time bar.
* **6 UI Themes:** Blue, Studio Pro, Green, Purple, Dark, and Orange.

---

## Privacy & Security Architecture

* **Zero Network Footprint:** Extension pages enforce a strict `connect-src 'none'` Content Security Policy—no external CDNs, analytics, or background pings.
* **100% On-Device Storage:** All preferences, presets, and notebook tabs remain in `chrome.storage.local`.
* **Safe Execution:** All bundled `.woff2` fonts, audio synthesis, and calculator math run locally with zero `eval()` usage.
* **Open-Source Font Compliance:** Full attributions and verbatim **SIL OFL-1.1** and **Ubuntu Font Licence 1.0** texts are bundled inside `legal.html`.

---

### Why the Typography Suite?
---
Most websites still default to legacy typefaces designed in the 1990s for low-DPI CRT monitors, which can cause optical crowding and eye strain on modern high-DPI displays. Cloudy Reader replaces them with **20 bundled, open-source `.woff2` fonts** organized across four functional suites (*Power, Wellness, Tech, and Scholar*), paired with optical smoothing, Custom Static Sets, and Auto-Match light/dark pairings. Every font file is served **100% locally**—zero CDN calls, zero outbound requests, zero telemetry.

---

## Installation (Load Unpacked — Chrome, Brave, Edge)

1. Download the latest `cloudy-reader-v1.9.0.zip` from **Releases** (or click **Code → Download ZIP**).
2. Extract the ZIP to a permanent folder on your computer (do not delete the folder after loading).
3. Open your browser's extensions page:
   * **Chrome:** `chrome://extensions`
   * **Brave:** `brave://extensions`
   * **Edge:** `edge://extensions`
4. Toggle **Developer mode** ON (top-right), click **Load unpacked**, and select the extracted `cloudy-reader` folder.
5. Pin **Cloudy Reader** to your toolbar and click the icon to launch.

*(Note: Browser security policies prevent extensions from modifying internal browser pages like `chrome://` or the Web Store. Refresh any already-open webpage once after installing so the content script connects.)*

---

## Disclaimer

Cloudy Reader is a client-side environmental and visual preference utility, not a medical device or a certified ADA/WCAG/Section 508 compliance overlay. It is not intended to diagnose, treat, cure, or prevent any clinical condition. Optional full-screen lighting modes and synthesized tones are provided for personal comfort—discontinue use if you experience visual or auditory discomfort. Provided "AS IS" without warranty. See `legal.html` for full legal, privacy, and licensing terms.
