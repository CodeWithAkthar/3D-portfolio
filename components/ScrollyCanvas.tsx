"use client";

import { useEffect, useRef } from "react";

const FRAME_COUNT = 120;

function getFramePath(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `/sequence/frame_${padded}_delay-0.066s.png`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const currentFrameRef = useRef(-1);
  const pendingFrameRef = useRef(0);
  const rafIdRef = useRef(0);
  const canvasSizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // ─── Canvas context (no alpha = faster compositing) ───
    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true, // reduces latency on supported browsers
    });
    if (!ctx) return;

    // ─── Resize handler ───
    const setCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      // Only resize if dimensions actually changed
      if (w === canvasSizeRef.current.w && h === canvasSizeRef.current.h) return;
      canvasSizeRef.current = { w, h };
      canvas.width = w;
      canvas.height = h;
      // Force redraw after resize
      currentFrameRef.current = -1;
    };

    setCanvasSize();
    const resizeObserver = new ResizeObserver(setCanvasSize);
    resizeObserver.observe(canvas);

    // ─── Draw a frame (cover-fit) ───
    const drawFrame = (idx: number) => {
      const bm = bitmapsRef.current[idx];
      if (!bm) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bm.width;
      const ih = bm.height;

      const scale = Math.max(cw / iw, ch / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      const sx = (cw - sw) * 0.5;
      const sy = (ch - sh) * 0.5;

      ctx.drawImage(bm, sx, sy, sw, sh);
      currentFrameRef.current = idx;
    };

    // ─── Render loop (single rAF loop, no per-event scheduling) ───
    let isRunning = true;

    const tick = () => {
      if (!isRunning) return;
      const target = pendingFrameRef.current;
      if (target !== currentFrameRef.current) {
        drawFrame(target);
      }
      rafIdRef.current = requestAnimationFrame(tick);
    };
    rafIdRef.current = requestAnimationFrame(tick);

    // ─── Scroll → frame index mapping ───
    const onScroll = () => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(
        Math.max(-rect.top / scrollable, 0),
        1
      );
      pendingFrameRef.current = Math.round(progress * (FRAME_COUNT - 1));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initial position

    // ─── Preload images as ImageBitmaps (GPU-ready) ───
    // Load in priority order: first frame, then rest in small batches
    const loadBitmap = async (i: number) => {
      try {
        const res = await fetch(getFramePath(i));
        const blob = await res.blob();
        const bm = await createImageBitmap(blob);
        bitmapsRef.current[i] = bm;
      } catch {
        // silently skip failed frames
      }
    };

    const preload = async () => {
      // Load first frame immediately
      await loadBitmap(0);
      onScroll(); // trigger draw with first frame

      // Load rest in parallel batches of 8
      const BATCH = 8;
      for (let start = 1; start < FRAME_COUNT; start += BATCH) {
        const batch: Promise<void>[] = [];
        for (let j = start; j < Math.min(start + BATCH, FRAME_COUNT); j++) {
          batch.push(loadBitmap(j));
        }
        await Promise.all(batch);
      }
    };

    preload();

    // ─── Cleanup ───
    return () => {
      isRunning = false;
      cancelAnimationFrame(rafIdRef.current);
      window.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
      // Close bitmaps to free GPU memory
      bitmapsRef.current.forEach((bm) => bm?.close());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          style={{
            display: "block",
            willChange: "contents",
          }}
        />
      </div>
    </div>
  );
}
