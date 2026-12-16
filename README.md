# 3D House — Cinematic Frame Experience

A responsive, scroll-driven architectural walkthrough built with React, Vite and GSAP ScrollTrigger. The supplied 38 portrait frames are used as the visual sequence; scrolling scrubs through them.

## Setup

```bash
npm install
npm run dev
```

## Add the supplied frame sequence

Extract the 38 supplied JPG files into:

```
public/frames/
  frame_001.jpg
  frame_002.jpg
  ...
  frame_038.jpg
```

The app preloads all 38 images before enabling the scroll experience. Keep the filenames and three-digit numbering unchanged.

## Build

```bash
npm run build
npm run preview
```

## Implementation notes

- GSAP ScrollTrigger pins the cinematic stage while the scroll position scrubs the frame sequence.
- The hero and closing sections frame the walkthrough as an architectural film.
- The image sequence remains the source of truth; no replacement renders are generated.
- The supplied frames are 720 × 1280 portrait JPGs. The stage uses `object-fit: contain` to preserve the complete composition on desktop and mobile.
