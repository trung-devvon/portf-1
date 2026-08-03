import { useEffect, useRef, useState } from 'react';

export default function AsciiAvatar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Use a mutable ref for high-frequency mouse updates without triggering re-renders
  const mouseRef = useRef({ x: -1000, y: -1000, isHovered: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load the target avatar image
    const img = new Image();
    img.src = '/trung.jpg';
    img.crossOrigin = 'anonymous';

    let animationFrameId: number;
    let isLoopActive = false; // Tracks if animation loop is running

    let points: Array<{
      x0: number; // Base x coordinate
      y0: number; // Base y coordinate
      x: number;  // Current x coordinate
      y: number;  // Current y coordinate
      char: string;
      r: number;
      g: number;
      b: number;
      brightness: number;
    }> = [];

    // Grid sizing
    const displayWidth = 380;
    const displayHeight = 380;
    const asciiRamp = [' ', '.', 't', 'r', 'u', 'n', 'g'];

    // Helper to draw a single static frame (useful when settling or loading)
    const drawStaticFrame = () => {
      ctx.fillStyle = '#090A0F';
      ctx.fillRect(0, 0, displayWidth, displayHeight);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        ctx.fillStyle = `rgb(${p.r}, ${p.g}, ${p.b})`;
        ctx.fillText(p.char, p.x, p.y);
      }
    };

    // Physics/distortion animation loop
    let time = 0;
    const tick = () => {
      time += 1.5;
      ctx.fillStyle = '#090A0F';
      ctx.fillRect(0, 0, displayWidth, displayHeight);

      // Simulation parameters
      const radius = 100;
      const maxAmplitude = 18;
      const frequency = 0.06;
      const speed = 0.08;

      const currentMouse = mouseRef.current;
      let allSettled = true;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        let targetX = p.x0;
        let targetY = p.y0;
        let colorGlow = 0;

        if (currentMouse.isHovered) {
          const dx = p.x0 - currentMouse.x;
          const dy = p.y0 - currentMouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radius) {
            const angle = Math.atan2(dy, dx);
            const falloff = 1 - dist / radius; // Linear falloff
            
            // Wave displacement mimicking WebGL liquid distortion
            const waveEffect = Math.sin(dist * frequency - time * speed) * maxAmplitude * falloff;

            targetX = p.x0 + Math.cos(angle) * waveEffect;
            targetY = p.y0 + Math.sin(angle) * waveEffect;
            colorGlow = falloff;
          }
        }

        // Smooth physics interpolation
        p.x += (targetX - p.x) * 0.12;
        p.y += (targetY - p.y) * 0.12;

        // Check if particle has settled back to its base position
        const distFromBase = Math.abs(p.x - p.x0) + Math.abs(p.y - p.y0);
        if (distFromBase > 0.15) {
          allSettled = false;
        }

        // Dynamic glow and glitching
        let charToDraw = p.char;
        if (colorGlow > 0.1 && Math.random() < 0.03 * colorGlow) {
          charToDraw = asciiRamp[Math.floor(Math.random() * asciiRamp.length)];
        }

        const glowR = Math.min(255, Math.round(p.r + (255 - p.r) * colorGlow * 0.7));
        const glowG = Math.min(255, Math.round(p.g + (255 - p.g) * colorGlow * 0.7));
        const glowB = Math.min(255, Math.round(p.b + (255 - p.b) * colorGlow * 0.7));

        ctx.fillStyle = `rgb(${glowR}, ${glowG}, ${glowB})`;
        ctx.fillText(charToDraw, p.x, p.y);
      }

      // If mouse is not hovered and all particles have settled back, suspend loop (0% CPU)
      if (!currentMouse.isHovered && allSettled) {
        // Snap points to base values to prevent drift
        for (let i = 0; i < points.length; i++) {
          points[i].x = points[i].x0;
          points[i].y = points[i].y0;
        }
        drawStaticFrame();
        isLoopActive = false;
        return; // Stops requesting next animation frame
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    // Helper to dynamically launch/restart loop on mouse action
    const startLoop = () => {
      if (!isLoopActive) {
        isLoopActive = true;
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    // Connect handlers for active loop triggering
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left) * (displayWidth / rect.width);
      mouseRef.current.y = (e.clientY - rect.top) * (displayHeight / rect.height);
      startLoop(); // Ensure loop runs when mouse is active
    };

    const handleMouseEnter = () => {
      mouseRef.current.isHovered = true;
      startLoop();
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovered = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      startLoop(); // Let loop run briefly to settle points back, then it auto-suspends
    };

    // Bind event listeners to canvas
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseenter', handleMouseEnter);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    img.onload = () => {
      setImageLoaded(true);

      // RESTORED grid resolution to 64 columns for clarity
      const maxCols = 64;
      const aspect = img.width / img.height;
      const charAspectRatio = 0.58; // Monospace cell ratio

      const cols = maxCols;
      const rows = Math.round((cols / aspect) * charAspectRatio);

      // Create an offscreen canvas to scale and sample pixel colors
      const offscreenCanvas = document.createElement('canvas');
      offscreenCanvas.width = cols;
      offscreenCanvas.height = rows;
      const offscreenCtx = offscreenCanvas.getContext('2d');
      if (!offscreenCtx) return;

      offscreenCtx.drawImage(img, 0, 0, cols, rows);
      const imgData = offscreenCtx.getImageData(0, 0, cols, rows);
      const pixels = imgData.data;

      // Adjust canvas resolution for High-DPI screens
      const dpr = window.devicePixelRatio || 1;
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;
      ctx.scale(dpr, dpr);

      // Sizing of grid cells in the display canvas
      const cellWidth = displayWidth / cols;
      const cellHeight = displayHeight / rows;

      points = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pixelIndex = (r * cols + c) * 4;
          const red = pixels[pixelIndex];
          const green = pixels[pixelIndex + 1];
          const blue = pixels[pixelIndex + 2];
          const alpha = pixels[pixelIndex + 3];

          if (alpha < 50) continue;

          // Standard relative luminance formula
          const brightness = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
          if (brightness < 0.08) continue;

          const charIndex = Math.floor(brightness * (asciiRamp.length - 1));
          const char = asciiRamp[charIndex];

          const x0 = c * cellWidth + cellWidth / 2;
          const y0 = r * cellHeight + cellHeight / 2;

          points.push({
            x0,
            y0,
            x: x0,
            y: y0,
            char,
            r: red,
            g: green,
            b: blue,
            brightness,
          });
        }
      }

      // Configure font settings
      ctx.font = 'bold 7.5px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Draw initial static state (loop is suspended by default at load)
      drawStaticFrame();
    };

    img.onerror = () => {
      setError('Could not load avatar image.');
    };

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseenter', handleMouseEnter);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      className="relative w-[380px] h-[380px] flex items-center justify-center cursor-none select-none"
    >
      {error ? (
        <div className="text-white/40 font-mono text-sm">{error}</div>
      ) : !imageLoaded ? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-t-[#00F0FF] border-white/5 animate-spin"></div>
          <span className="text-[10px] font-mono tracking-widest text-[#00F0FF]">INITIALIZING NEURAL NETWORK...</span>
        </div>
      ) : null}
      
      <canvas
        ref={canvasRef}
        onContextMenu={(e) => e.preventDefault()}
        className="block rounded-lg transition-transform duration-300"
      />
    </div>
  );
}
