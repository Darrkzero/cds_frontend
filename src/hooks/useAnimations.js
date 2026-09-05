import { useState, useEffect, useRef } from "react";

export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* Scale.com-style scroll reveal for a section and its children.
   Returns [ref, inView, reveal] where reveal(i) produces the staggered
   blur→sharp fade-up style for the i-th child. Signature slow spring easing;
   respects prefers-reduced-motion (no transform/blur, instant opacity). */
export function useStaggerInView(threshold = 0.15, { step = 0.09, distance = 34, blur = 8 } = {}) {
  const [ref, inView] = useInView(threshold);
  const reduced = typeof window !== "undefined"
    && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const reveal = (i = 0) => {
    if (reduced) return { opacity: inView ? 1 : 0, transition: "opacity .4s ease" };
    return {
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : `translateY(${distance}px)`,
      filter: inView ? "blur(0)" : `blur(${blur}px)`,
      transition: `opacity .8s cubic-bezier(.16,1,.3,1) ${i * step}s, transform .8s cubic-bezier(.16,1,.3,1) ${i * step}s, filter .8s cubic-bezier(.16,1,.3,1) ${i * step}s`,
      willChange: "opacity, transform, filter",
    };
  };

  return [ref, inView, reveal];
}

export function useCounter(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      current += step;
      if (current >= end) { setCount(end); clearInterval(timer); }
      else setCount(current);
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return [count, ref];
}

/* Rotates through a list of words, typing then deleting each one.
   Returns the text currently shown. */
export function useTypewriter(words, { typeSpeed = 90, deleteSpeed = 45, pause = 1600 } = {}) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let delay = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && text === current) delay = pause;            // full word → hold
    if (deleting && text === "") { setDeleting(false); setWordIdx(i => i + 1); delay = 300; }

    const t = setTimeout(() => {
      setText(prev => {
        if (deleting) return current.slice(0, prev.length - 1);
        return current.slice(0, prev.length + 1);
      });
      if (!deleting && text === current) setDeleting(true);
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, wordIdx, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

/* Subtle mouse-driven tilt/parallax. Spread the returned handlers onto an
   element and read `style` for the transform. */
export function useTilt(max = 8) {
  const [style, setStyle] = useState({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" });

  const onMouseMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg)`,
      transition: "transform .1s ease-out",
    });
  };
  const onMouseLeave = () => {
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
      transition: "transform .6s cubic-bezier(.16,1,.3,1)",
    });
  };

  return { style, onMouseMove, onMouseLeave };
}
