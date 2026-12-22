import React, { useEffect, useRef } from "react";

// One observer for the whole page.
let observer;
const getObserver = () => {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Anything already scrolled past counts as seen, so a fast jump
          // never leaves a gap behind.
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
  }
  return observer;
};

/**
 * Brings its content in once, the first time it is seen.
 *   media   uncover with a clip instead of rising (screenshots, video)
 *   index   position in a group; each step adds 60ms
 * Content is visible from the start without JS or with reduced motion.
 */
export default function Reveal({
  as: Tag = "div",
  media = false,
  index = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${media ? "reveal-media" : "reveal"} ${className}`.trim()}
      style={index ? { ...style, "--i": index } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
