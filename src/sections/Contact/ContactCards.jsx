import styles from "./Contact.module.css";
import { contacts } from "./contactData";

function ContactCards() {
  return (
    <div className={styles.cards}>

      {contacts.map((item) => (

        <a
          key={item.id}
          href={item.link}
          className={styles.card}
        >

          <span className={styles.icon}>
            {item.icon}
          </span>

          <span className={styles.label}>
            {item.label}
          </span>

        </a>

      ))}

    </div>
  );
}

export default ContactCards;