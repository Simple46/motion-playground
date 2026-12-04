import { useTheme } from "../context/ThemeContext";

/**
 * Returns the motion values for the active theme.
 * Components use these instead of hard-coded numbers, so switching
 * the motion personality changes the feel of the whole interface.
 *
 * Copying a component into your own project? Replace this hook
 * with your own constants.
 */
// export function useMotionTheme() {
//   const { motion } = useTheme();

//   return {
//     spring: motion.spring,
//     tween: { duration: motion.duration, ease: motion.ease },
//     stagger: motion.stagger,
//   };
// }

export function useMotionTheme() {
  const { motion } = useTheme();

  return {
    name: motion.name,
    spring: motion.spring,
    config: {
      stiffness: motion.spring.stiffness,
      damping: motion.spring.damping,
      mass: motion.spring.mass ?? 1,
    },
    tween: { duration: motion.duration, ease: motion.ease },
    stagger: motion.stagger,
  };
}
