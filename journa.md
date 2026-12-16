# 3D House — Project Journal

> Living project journal. Update this file whenever a meaningful project decision, implementation change, asset change, test result, deployment change, or known issue occurs.

## Project overview

**Repository:** [Audaa-Cyber/3D-house](https://github.com/Audaa-Cyber/3D-house)  
**Default branch:** `main`  
**Working title / visual identity:** Atelier House  
**Project type:** Cinematic, scroll-driven architectural walkthrough using a supplied image sequence.

The goal is to turn the supplied house-tour frames into a polished, responsive web experience. Scrolling through the page scrubs the image sequence to create the feeling of moving through the residence. The supplied frames are the visual source of truth; do not replace them with unrelated stock images or generated house imagery.

## User-provided assets

- The user supplied a ZIP containing **38 JPG frames**.
- Frame dimensions: **720 × 1280 px** (portrait, 9:16).
- Original filenames: `frame_001.jpg` through `frame_038.jpg`.
- The ZIP's enclosing folder has a long Klickpin-derived name referring to creative stretch-routine tips. This appears to be a misleading archive name; the actual extracted assets are the 38 house-tour frames.
- The frame sequence depicts a modern residence and its spaces, including exterior / garden views and interior areas such as living, dining, kitchen, circulation, bedroom and bathroom spaces.
- A contact sheet was generated during inspection to verify the sequence visually.
- A repackaged archive was created at `3d-house-frames.zip`, with the intended repository structure `public/frames/frame_001.jpg` ... `frame_038.jpg`. The archive contains the original JPG bytes, placed under `public/frames/`.

**Required asset location in the repository:**

```
public/
  frames/
    frame_001.jpg
    frame_002.jpg
    ...
    frame_038.jpg
```

Keep the three-digit numbering and names unchanged. The frame files must be committed/deployed with the application; otherwise requests to `/frames/frame_001.jpg` etc. will fail and the walkthrough cannot display its sequence.

## Current implementation found in the repository

The following files were inspected on 2026-12-17:

- `package.json`
  - Vite + React application.
  - Dependencies include React 18, GSAP 3, `@gsap/react`, Lucide React, Vite and the React Vite plugin.
  - Scripts: `npm run dev`, `npm run build`, `npm run preview`.
- `src/App.jsx`
  - React single-page experience.
  - Defines `TOTAL_FRAMES = 38`.
  - Resolves frame paths using `/frames/frame_NNN.jpg`.
  - Preloads the 38 images and displays a percentage / frame-count loading screen.
  - Registers GSAP ScrollTrigger.
  - Uses a pinned `.stage` while scrolling through `.story`; the playhead scrubs from frame 1 to frame 38.
  - Defines six narrative chapter markers at frames 1, 4, 12, 19, 26 and 37.
  - Includes an opening hero, cinematic walkthrough, chapter copy, and closing section.
  - Uses the project label “ATELIER HOUSE” and editorial copy such as “Space to slow down.”
  - Includes a sound toggle control in the interface, but there is no audio playback implementation yet; the toggle currently only changes its displayed state.
- `src/styles.css`
  - Dark charcoal / muted olive / warm stone visual palette.
  - Responsive desktop and mobile layouts.
  - Full-height hero and pinned frame stage.
  - Portrait frames use `object-fit: contain` to preserve the full image composition.
  - Typography uses Manrope and DM Mono with Georgia italic accents.
  - Reduced-motion preference receives limited CSS handling.
- `src/main.jsx`
  - React root mount and stylesheet import.
- `index.html`
  - Page title: “Atelier House — A Cinematic Residence”.
  - Loads Manrope and DM Mono from Google Fonts.
- `README.md`
  - Describes setup, frame placement, build commands and the image-sequence implementation.

## Experience and design direction

1. A premium architectural-film presentation, not a generic template landing page.
2. Editorial typography and restrained motion.
3. Dark charcoal backgrounds with warm stone / muted olive accents.
4. Hero introduction before the walkthrough.
5. Scroll-controlled frame sequence as the central interaction.
6. Six chapter moments to give the tour a narrative structure.
7. Closing statement and return-to-top action.
8. Responsive behavior, with particular attention to the portrait source frames on mobile.
9. Preserve the entire source frame composition rather than cropping important architectural details.

## Technical approach

- **React + Vite:** application and development server.
- **GSAP + ScrollTrigger:** pinned scroll section and frame scrubbing.
- **Original JPG sequence:** visual animation source.
- **CSS:** layout, typography, overlays and responsive treatment.

Important distinction: this is currently a **2D image-sequence animation that creates a cinematic camera-movement impression**. It is not yet a true navigable 3D scene built from geometry, and it does not yet export an MP4 video. Three.js is not currently listed as a dependency or used by the inspected source files. If true 3D camera freedom or an exported video becomes a requirement, treat that as a separate implementation phase and assess whether the available source frames contain enough spatial information.

## Setup and commands

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Current known gaps / verification required

- [ ] Confirm all 38 original JPGs are present under `public/frames/` in the Git repository.
- [ ] Confirm the deployed site can load every frame without 404 errors.
- [ ] Run `npm run build` after assets are installed.
- [ ] Test the full scroll sequence from frame 1 through frame 38.
- [ ] Test chapter copy timing and visibility against the actual scroll distance.
- [ ] Test desktop, tablet and mobile layouts.
- [ ] Check image preloading behavior and failure handling. Current preloader counts both load and error events as completed; a missing frame could still allow the app to become “ready”.
- [ ] Review performance and memory use on mobile devices.
- [ ] Decide whether sound is required; current sound control is visual only.
- [ ] Decide whether the deliverable remains a scroll-driven website or also needs an MP4 export.
- [ ] If true 3D is required, plan a separate Three.js / 3D asset pipeline rather than describing the current frame sequence as actual 3D geometry.

## Project history

### 2026-12-17 — Project kickoff and asset inspection

- User confirmed creation of a repository named **3D house** and supplied a ZIP of frames.
- Inspected the uploaded ZIP: 38 JPG images, each 720 × 1280 px.
- Identified the expected sequence names: `frame_001.jpg` through `frame_038.jpg`.
- Generated a contact sheet to inspect the supplied sequence.
- Repacked the frames into `3d-house-frames.zip` using the target path `public/frames/`.
- Identified the intended implementation as a scroll-driven cinematic walkthrough using the supplied frames.
- Inspected the repository's existing README and application source files to ground this journal in the actual current code.
- Confirmed that the repository already contains the React/Vite/GSAP application files described above.
- Confirmed that `journa.md` did not previously exist.
- No claim is made here that the frame ZIP has already been committed to the repository; asset presence on the GitHub branch still needs to be verified.

## Ongoing journal rules

For every future meaningful update, append a dated entry containing:
- What changed.
- Why it changed / which requirement it addresses.
- Files and assets affected.
- Commands or checks run and their actual results.
- Any remaining issue or next step.

Do not mark a task complete unless it has actually been implemented and verified. Distinguish planned work from completed work, and record failed checks honestly.


### 2026-12-17 — Frame integration and local build verification

- Connected to the user's Windows computer through Desktop Commander.
- Located the extracted source sequence at `C:\\Users\\bintm\\Downloads\\3d house\\From_Klickpin_com-_Steal_these_creative_stretch_routine_tips_everyone_will_ask_you_about_with_beginner-friendly_tips_and_easy_details_and_create_a_frames`.
- Copied all 38 JPG files into `public/frames/` without renaming or recompressing them.
- Verified 38 files are present; Pillow inspection confirmed every frame is 720 × 1280 px. Combined source size is approximately 15.4 MB.
- Installed npm dependencies; audit reported 0 vulnerabilities.
- Initial `npm run build` completed successfully with Vite 6.4.6.
- Removed the non-functional sound toggle from `src/App.jsx` and its CSS because no audio playback exists in the project.
- Added `.gitignore` entries for dependencies, build output, Vercel metadata, environment files and common OS artifacts.
- Remaining: run a final build after the UI cleanup, commit and push the project changes, create/link the Vercel project and verify its deployment.
