import { motion } from "framer-motion";
import styles from "./Contact.module.css";
import { contacts } from "./contactData";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

function ContactCards() {
  return (
    <motion.div
      className={styles.cards}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {contacts.map((item, i) => (

        <motion.a
          key={item.id}
          href={item.link}
          className={styles.card}
          variants={cardVariants}
          custom={i}
        >

          <span className={styles.icon}>
            {item.icon}
          </span>

          <span className={styles.label}>
            {item.label}
          </span>

        </motion.a>

      ))}

    </motion.div>
  );
}

export default ContactCards;