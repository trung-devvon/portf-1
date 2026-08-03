# Tech Stack Section Redesign Design Spec (Updated)

## Goal Description
Redesign the `TechStack` component to address the layout imbalance (heavy text on the left, empty space on the right). We introduce:
1. A balanced, wider header layout.
2. An interactive, giant background text that zooms and pans on scroll (Parallax).
3. A pair of rotated, wide-spanning marquee strips that slice through the right-hand empty space.
4. A vertical Timeline Tree mapping technical capabilities with custom cyberpunk-styled glassmorphism cards.

---

## Design Refinements & User Feedback
- **Header Re-balance**: Instead of a narrow 2-column layout that pushes all typography to the left, the title `THE ENGINE BEHIND THE EXPERIENCE` will stretch across a wider container. Sub-features (Interactive UI, Clean Codebase) and description texts will sit underneath in a row-based layout (columns side-by-side).
- **Giant Parallax Text**: A huge background stroke text (`E N G I N E` or `T E C H`) sized at `18vw` will scale up from `0.9` to `1.3` on scroll, creating a highly immersive 3D spatial effect.
- **Rotated Marquees**: The two infinite marquee rows will be rotated by `-6deg`, expanding off the right screen boundary, filling the empty gap dynamically.
- **Hardware-Accelerated Timeline**: The center vertical line and cyberpunk vát góc nodes are kept from the previous revision to maintain optimized performance (60 FPS, GPU-driven `scaleY` and `transform`).

---

## Proposed Technical Changes

### 1. Component: [TechStack.tsx](file:///Users/Dinhtrung/Documents/awwwards-portfolio/src/components/TechStack.tsx)

#### Header Restructuring:
- Use a grid or flex-col layout. Title at the top spanning full width (`text-4xl md:text-6xl font-bold tracking-tight text-white`).
- Below it, a 3-column layout:
  - Column 1: Description text (`max-w-sm text-sm text-white/60 font-light leading-relaxed`).
  - Column 2: Interactive UI sub-feature.
  - Column 3: Clean Codebase sub-feature.

#### Rotated Marquees (Right-hand space):
- Wrap the marquees in a container positioned absolutely on the mid-right side (`absolute right-0 top-24 w-full md:w-[55%] pointer-events-none z-0 overflow-hidden select-none`).
- Apply transform: `rotate(-6deg)` and scale up slightly to hide container seams.

#### Giant Parallax Text:
- Add a text element in the background:
  ```html
  <div className="giant-bg-text absolute right-0 top-10 font-display text-[15vw] font-black text-transparent select-none pointer-events-none opacity-5 tracking-tighter" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
    ENGINE
  </div>
  ```
- GSAP ScrollTrigger will bind to this element, scaling and translating it to create depth.

---

## Verification Plan

### Build Check
- Run type checks:
  ```bash
  npx tsc --noEmit
  ```

### Visual Verification
- Ensure the giant background text scales smoothly when scrolling.
- Verify the header columns align correctly on wide screens and wrap cleanly on mobile.
- Verify the `-6deg` rotated marquee does not cause unwanted horizontal overflow on the page body.
