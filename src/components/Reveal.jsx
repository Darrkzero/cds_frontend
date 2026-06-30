import { useInView } from "../hooks/useAnimations";

/* Scroll-triggered reveal wrapper.
   Wrap any block to have it fade + slide into view when scrolled to.

   <Reveal>            → fade up
   <Reveal dir="left"> → slide in from the left
   <Reveal delay={.2}> → stagger the start
   <Reveal as="li">    → render a different element

   Honours prefers-reduced-motion via the .reveal CSS (see index.css). */
const OFFSETS = {
  up:    "translateY(40px)",
  down:  "translateY(-40px)",
  left:  "translateX(-48px)",
  right: "translateX(48px)",
  zoom:  "scale(.94)",
};

export default function Reveal({
  children,
  dir = "up",
  delay = 0,
  duration = 0.8,
  threshold = 0.15,
  as: Tag = "div",
  style = {},
  ...rest
}) {
  const [ref, inView] = useInView(threshold);
  return (
    <Tag
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : OFFSETS[dir] || OFFSETS.up,
        transition: `opacity ${duration}s cubic-bezier(.16,1,.3,1) ${delay}s, transform ${duration}s cubic-bezier(.16,1,.3,1) ${delay}s`,
        willChange: "opacity, transform",
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
