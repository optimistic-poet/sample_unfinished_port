import styles from "./Ending.module.css";

import EndingContent from "./EndingContent";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";

function Ending() {
  return (
    <AnimatedSection>
    <section className={styles.ending} id="ending">

      <div className={styles.container}>

        <EndingContent />

      </div>

    </section>
    </AnimatedSection>
  );
}

export default Ending;