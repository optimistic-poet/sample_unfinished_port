import styles from "./Skills.module.css";

import SkillsContent from "./SkillsContent";
import SkillsCloud from "./SkillsCloud";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";

function Skills() {
  return (
    <AnimatedSection>
    <section className={styles.skills} id="skills">

      <div className={styles.container}>

        <SkillsContent />

        <SkillsCloud />

      </div>

    </section>
    </AnimatedSection>
  );
}

export default Skills;