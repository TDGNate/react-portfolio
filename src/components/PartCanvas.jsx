import React, { useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { useTheme } from "../theme/ThemeContext";
import { drawPart, readPartColors } from "../lib/part";

/**
 * A canvas that draws the site's part (src/lib/part.js) and nothing more: it
 * paints when told to and never runs a loop of its own.
 *
 *   <PartCanvas stage={1} label="A game block" />        still artwork
 *   ref.current.draw(stage, turn)                        scroll-driven scene
 */
const PartCanvas = React.forwardRef(function PartCanvas(
  { stage = 0, turn = 0, scale = 1, labels = true, page = false, label, className = "" },
  ref
) {
  const canvas = useRef(null);
  const state = useRef({ stage, turn, w: 0, h: 0, colors: null });
  const { mode } = useTheme();

  const paint = useCallback(() => {
    const { stage: s, turn: t, w, h, colors } = state.current;
    if (!w || !colors) return;
    const ctx = canvas.current.getContext("2d");
    const dpr = canvas.current.width / w;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawPart(ctx, w, h, s, colors, { turn: t, scale, labels, page });
  }, [scale, labels, page]);

  useImperativeHandle(
    ref,
    () => ({
      draw(s, t = 0) {
        state.current.stage = s;
        state.current.turn = t;
        paint();
      },
    }),
    [paint]
  );

  useEffect(() => {
    const el = canvas.current;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      state.current.w = width;
      state.current.h = height;
      paint();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [paint]);

  useEffect(() => {
    let live = true;
    state.current.colors = readPartColors(canvas.current);
    paint();
    // Labels need the webfont; repaint once it is in.
    if (document.fonts) document.fonts.ready.then(() => live && paint());
    return () => {
      live = false;
    };
  }, [mode, paint]);

  return (
    <canvas
      ref={canvas}
      className={`part-canvas ${className}`.trim()}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
});

export default PartCanvas;
