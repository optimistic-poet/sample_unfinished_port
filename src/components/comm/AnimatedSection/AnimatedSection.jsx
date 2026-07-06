import { motion } from "framer-motion";
import styles from "./AnimatedSection.module.css";

function AnimatedSection({ children }) {
  return (
    <motion.section
      className={styles.section}
      initial={{
        opacity:0,
y:120,
scale:.96
      }}
      whileInView={{
        opacity:1,
y:0,
scale:1
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.section>
  );
}

export default AnimatedSection;