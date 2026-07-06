export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },

  exit: {
    opacity: 0,
    y: -25,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};