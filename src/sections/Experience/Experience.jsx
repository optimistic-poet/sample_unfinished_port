import styles from "./Experience.module.css";

import ExperienceContent from "./ExperienceContent";
import Timeline from "./Timeline";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";

function Experience() {
  return (
    <AnimatedSection>
    <section className={styles.experience} id="experience">

      <div className={styles.container}>

        <ExperienceContent />

        <Timeline />

      </div>

    </section>
    </AnimatedSection>
  );
}

export default Experience;