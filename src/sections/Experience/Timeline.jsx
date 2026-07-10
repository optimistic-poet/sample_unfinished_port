import { motion } from "framer-motion";
import styles from "./Experience.module.css";
import { experiences } from "./experienceData";

function Timeline() {
  return (
    <div className={styles.timeline}>

      <motion.div
        className={styles.line}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        style={{ transformOrigin: "top" }}
        transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
      />

      {experiences.map((item, i) => (

        <motion.div
          className={styles.item}
          key={item.id}
          initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: i * 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >

          <div className={styles.dot}></div>

          <div className={styles.card}>

            <p className={styles.year}>
              {item.year}
            </p>

            <h3 className={styles.role}>
              {item.role}
            </h3>

            <p className={styles.org}>
              {item.organization}
            </p>

            <p className={styles.desc}>
              {item.description}
            </p>

          </div>

        </motion.div>

      ))}

    </div>
  );
}

export default Timeline;