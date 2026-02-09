/**
 * Motion Tokens for Premium Portfolio
 * Standardizing animations using Framer Motion.
 */

export const MotionTokens = {
  transition: {
    premium: {
      type: "spring",
      damping: 25,
      stiffness: 120,
    } as const,
    smooth: {
      type: "tween",
      ease: [0.4, 0, 0.2, 1], // Standard Ease
      duration: 0.5,
    } as const,
    gentle: {
      type: "spring",
      damping: 30,
      stiffness: 100,
    } as const,
    fast: {
      duration: 0.2,
      ease: "easeOut",
    } as const,
  },
  easing: {
    apple: [0.25, 0.1, 0.25, 1],
    linear: [0, 0, 1, 1],
    in: [0.4, 0, 1, 1],
    out: [0, 0, 0.2, 1],
    inOut: [0.4, 0, 0.2, 1],
  },
  hover: {
    scale: 1.02,
    tilt: 5, // degrees
  },
  reveal: {
    initial: { opacity: 0, y: 20, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
} as const;
