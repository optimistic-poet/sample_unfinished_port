import styles from "./Contact.module.css";

import ContactContent from "./ContactContent";
import ContactCards from "./ContactCards";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";

function Contact() {
  return (
    <AnimatedSection>
    <section className={styles.contact} id="contact">

      <div className={styles.container}>

        <ContactContent />

        <ContactCards />

      </div>

    </section>
    </AnimatedSection>
  );
}

export default Contact;