export const fluidSpring = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 1,
};

export const slowFade = {
  initial: { opacity: 0, filter: "blur(10px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  exit: { opacity: 0, filter: "blur(10px)" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};