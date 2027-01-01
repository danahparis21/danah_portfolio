# Mica Danah Paris — Danah OS Portfolio

> Software Engineer & Business Analyst  
> Live Portfolio: [https://danahparis-portfolio.vercel.app](https://danahparis-portfolio.vercel.app)  
> Repository: [https://github.com/danahparis21/danah_portfolio](https://github.com/danahparis21/danah_portfolio)

---

## Overview

**Danah OS** is an interactive, macOS-inspired developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Three.js / React Three Fiber**.

It combines two complete experiences in one codebase:
- **Danah OS (Interactive Mode)** — A tactile desktop/mobile OS featuring a live Menu Bar, Control Center, Light & Dark mode, a 3D ASCII Star Lily, draggable folders, a laptop-based project window with scrollable case studies, a collaborative Secret Garden, and a 3D mechanical numpad.
- **One Page View (Recruiter Mode)** — A clean, scannable executive resume layout for fast review and PDF download.

---

## What's Inside

### 1. Hero — Danah OS & 3D ASCII Star Lily
- **macOS Menu Bar & Control Center**: Quick section navigation, **One Page View** toggle, **Light / Dark Mode** switch (persisted in `localStorage` with a smooth `0.65s` fade), **Pink Mode** switch (black, white, grey and chrome is the default), **Cursor Tutorial** toggle, **Sound Effects** volume/mute, and a **Stories** shortcut.
- **Floating glass sphere**: turns Pink Mode on from anywhere, and can be dragged to any side of the screen (the place is remembered); the colour spreads out from the button (View Transitions, with an instant change where unsupported).
- **Interactive 3D ASCII Star Lily**: Rendered on an HTML5 `<canvas>` with pointer-drag rotation and live telemetry (`ROT`, `STATUS`).
- **Draggable & Scrollable Folders**: Folders floating around the flower on desktop (`Framer Motion` drag) and an even grid on phones and tablets.

### Work Experience — DAMPA sa Tabing Dagat
- One paper folder with a steel clip: the demo on a laptop, a phone view, and one line each for the need, my role and the help. Content lives in `work` in `src/data/portfolioData.ts`.

### 2. Featured Work — Dual-Device Finder Window
- **Projects window**: Opens on all projects as laptops (screens in `posters/screen-<id>.webp`, type and tech stack in `LaptopDesktop.tsx`). Double-click (or tap) one to open it, then scroll inside the window for its full story. The window keeps one size.
- **Case studies**: Text and numbers live in `src/data/caseStudies.ts` (every project except Secret Garden). A project without an entry shows its bullets from `portfolioData.ts`. Blur student names before adding SEÑAS screenshots.
- **Dual-Device Demos**: Paired laptop + mobile phone mockups for **SEÑAS**, **Blessence**, **LAKBAY**, **AI Assisted Reviewer (GPT-OSS-120B)**, **Lazuli**, and **Danah's Secret Garden**.
- **Interactive Phone Zoom**: Hovering (desktop) or tapping (mobile) the phone mockup smoothly centers and enlarges it (`scale(1.6)`) with audio playback.

### 3. About Me & Tech Stack
- **Bento Grid**: Self-pitch video (hover-to-play on desktop, tap-to-play / tap-outside-to-stop on mobile), bio, **Desired Position** role pills, **Stories / Hobbies** swipeable card, and a scroll-scrubbed quote.
- **Tech Stack**: Categorized into **AI & ML**, **Frameworks**, **Languages**, **Tools**, and **AI-Assisted Development**, each with `lucide-react` icons. The list is `skills` in `src/data/portfolioData.ts` and also feeds One Page View.

### 4. Official Certificates — Quick Look Deck
- Staggered cardstock folder tabs with smooth cubic-bezier expansion, credential details, and PDF preview/download links.

### 5. Achievements & Experiences — QuickTime Reel
- Floating mini QuickTime windows for **SiKAPTala 2026**, **SDG Advocacy**, **Techno Fair 2026**, and **LEX 2026**—hover-to-preview on desktop and tap-to-expand inline on mobile.

### 6. Danah's Secret Garden — Collaborative Meadow
- Visitors draw a wildflower on an in-browser HTML5 `<canvas>` pad (with color palette, undo, and "surprise me" presets) and plant it into a shared meadow.
- Automatically switches to a **starry night sky** in Dark Mode.

### 7. Let's Connect — 3D Mechanical Numpad
- **Living ASCII screen**: the numpad's monitor greets visitors, then morphs into the pressed key's icon (envelope, GitHub mark, phone and more). Shapes live in `src/utils/ascii.ts`.
- Interactive 3D numpad built with **Three.js / React Three Fiber** featuring spring-animated keycaps (`Email`, `LinkedIn`, `GitHub`, `Resume`, `Call`, `ASMR`, and `Hire me`), Web Audio API / MP3 sound effects, and a mobile-optimized camera angle.

### 8. Field Notes & Stories (`/blogs`)
- Dedicated editorial page with tag filtering, desktop 2-column reader, and a mobile stack view with a **← Back to Stories** button.

---

## Tech Stack & Architecture

### Frontend & UI
- **Next.js (App Router)** + **React** + **TypeScript** (100% `.ts` / `.tsx` with centralized typed data in `src/data/`).
- **Tailwind CSS** + custom CSS transitions in `src/app/globals.css` for frosted glass, Aqua jelly buttons, and Light/Dark theming. Neutral and pink colours live in `src/app/theme.css`.
- **Framer Motion** for boot splash transitions, draggable folders, and micro-interactions.
- **Lucide React** for crisp UI and tech-stack icons.

### 3D, Canvas & Audio
- **Three.js / `@react-three/fiber` / `@react-three/drei`** for the 3D Mechanical Numpad.
- **HTML5 `<canvas>`** for the animated ASCII section drawings (`src/components/UI/AsciiArt.tsx`), the 3D ASCII Star Lily and the Secret Garden meadow/drawing pad.
- **Web Audio API** (`src/utils/sound.ts`) for UI clicks and mechanical keycap acoustics.

### Backend & Flower Storage / Validation
- **Next.js Route Handlers** (`src/app/api/`) power server-side endpoints.
- **Flower Storage**: Planted wildflowers are persisted in the cloud (with local fallback) so visitor blooms stay in the shared meadow across sessions.
- **Flower Validation**: Drawn strokes are validated before planting to ensure each submission is a genuine flower drawing.

### Images & Video Pipeline
- **Images**: Served via **Next.js `<Image>`** for automatic resizing, lazy loading, and format optimization.
- **Videos**: Project and pitch videos are encoded as **H.264 + AAC (`128k`) MP4s** at **720p / 30fps** with `-movflags +faststart` so metadata sits at the front of the file for fast streaming on iPhone and iPad.

---

## Performance & Smoothness Optimizations

- **Off-Screen Pausing (`IntersectionObserver`)**: The 3D ASCII Star Lily, 3D Contact Numpad (`frameloop={inView ? "always" : "never"}`), and Secret Garden canvas automatically pause when scrolled out of view to save MacBook and mobile battery.
- **iOS / iPad Video Buffering (`preload="auto"`)**: Ensures opening frames buffer immediately on Safari/Chrome iOS instead of sitting on a black screen.
- **Touch vs. Hover Separation**: Uses `window.matchMedia("(hover: hover)")` on interactive cards so mobile taps don't double-fire `onMouseEnter` + `onClick`.
- **iPad Safari GPU Layer Isolation**: `.blur-3xl` background glows use `transform: translateZ(0)` and `backface-visibility: hidden` to prevent WebKit compositor flickering.
- **Seamless Section Transitions**: 72px top/bottom gradient edge fades and `0.65s cubic-bezier(0.22, 1, 0.36, 1)` theme transitions keep scrolling and Light/Dark switching smooth on the eyes.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check
npx tsc --noEmit

# Production build
npm run build && npm run start
```
