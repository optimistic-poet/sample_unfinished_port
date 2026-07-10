import { motion } from "framer-motion";
import styles from "./Skills.module.css";
import { skills } from "./skillsData";
import Magnet from "./reactbits/Magnet";

function SkillsCloud() {
  return (
    <motion.div
      className={styles.cloud}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {skills.map((skill) => (
        <motion.div
          key={skill.id}
          className={styles.bubble}
          style={{
            top: skill.top,
            left: skill.left,
            right: skill.right,
            bottom: skill.bottom,
          }}
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.9 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
          }}
        >
          <Magnet padding={50} magnetStrength={5}>
            <span className={styles.name}>
              {skill.name}
            </span>
          </Magnet>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default SkillsCloud;