import { motion } from "framer-motion";
import styles from "./AnimatedSection.module.css";

function AnimatedSection({ children }) {
  return (
    <motion.section
      className={styles.section}
      initial={{
        opacity:0,
        y:120,
        scale:.95
      }}
      whileInView={{
        opacity:1,
        y:0,
        scale:1
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 1.4,
        ease: [0.2, 0.6, 0.3, 1],
      }}
    >
      {children}
    </motion.section>
  );
}

export default AnimatedSection;
