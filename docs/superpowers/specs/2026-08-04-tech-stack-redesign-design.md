# Spec: Technical Skills Section Redesign & Performance Freezing

This document details the visual redesign of the Technical Skills (`TechStack.tsx`) section. It introduces kinetic editorial typography, dynamic magnetic tech chips, and performance freezing to guarantee high rendering efficiency (60 FPS) and zero idle CPU usage.

---

## 1. Visual Redesign Details

### A. Kinetic Editorial Typography
The title `"THE ENGINE BEHIND THE EXPERIENCE"` will be split into three layout-controlled lines, styled for premium digital editorial expression:
1.  **Line 1 (`THE ENGINE`):** Ultra-bold, solid white (`font-black text-white uppercase tracking-tight`).
2.  **Line 2 (`BEHIND THE`):** Hollow text outline (`text-transparent -webkit-text-stroke-[1px] text-white/20 transition-colors duration-500 hover:text-white/10 hover:border-[#00F0FF]/30`).
3.  **Line 3 (`EXPERIENCE`):** Styled with a moving linear gradient overlay using text-clipping (`bg-gradient-to-r from-[#00F0FF] via-[#8B5CF6] to-[#00FF87] bg-clip-text text-transparent`).
-   **Entrance Animation:** Triggers on scroll. Each line will slide up vertically from `y: 100%` inside an `overflow-hidden` container wrapper, staggered for a fluid, premium reveal.

### B. Magnetic Tech Chips & Category Cards
1.  **Glassmorphism Panels:** The 3 skill categories (Frontend, Backend, Tools) are styled as translucent terminal blocks with angled corner polygon clip-paths and glowing borders matching their color system.
2.  **Magnetic Hover Interaction:**
    *   As the cursor approaches a tech chip, the chip will calculate the offset between the cursor position and the chip's center.
    *   Using a dampening spring calculation (linear interpolation / `lerp`), the chip will translate towards the cursor (up to a maximum threshold of `10px`).
    *   On mouse leave, the chip will smoothly ease back to its origin `(0, 0)` rather than snapping.
3.  **Hover Neon Glow Tracker:**
    *   Inside each card, a radial glow element (Cyan for FE, Purple for BE, Mint for Tools) will move behind the chips, tracking the exact mouse cursor coordinates.

---

## 2. Performance Freezing Plan (Resource Optimization)

To prevent idle CPU consumption and rendering overhead:
1.  **Viewport Freezing (IntersectionObserver):**
    *   An `IntersectionObserver` will monitor the `#tech` section.
    *   If `#tech` is off-screen (`isIntersecting === false`), all `mousemove` event listeners on the chips are detached, and the `requestAnimationFrame` render loop for the magnetic spring effect is paused completely.
2.  **User Inactivity Freezing:**
    *   If the user halts mouse movement within the active section for more than `2.0 seconds`, the mouse tracking loop enters a low-power standby mode.
    *   The loop resumes immediately upon the next detected mouse movement.
3.  **Dampened Recovery (Anti-Jitter):**
    *   Transitioning between active and inactive states uses interpolation to prevent element snapping or frame jitter.

---

## 3. Verification Plan

### Automated Checks
- Confirm type safety using `npx tsc --noEmit`.
- Verify production bundles compile without warnings.

### Manual Layout Auditing
- Verify responsive stacking at `< 1024px` widths.
- Audit idle CPU usage in Chrome DevTools Performance monitor to confirm mouse tracking loops freeze correctly when off-screen or inactive.
