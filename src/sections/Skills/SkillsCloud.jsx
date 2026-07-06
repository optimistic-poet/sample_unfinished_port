import styles from "./Skills.module.css";
import { skills } from "./skillsData";

function SkillsCloud() {
  return (
    <div className={styles.cloud}>
      {skills.map((skill) => (
        <div
          key={skill.id}
          className={styles.bubble}
          style={{
            top: skill.top,
            left: skill.left,
            right: skill.right,
            bottom: skill.bottom,
          }}
        >
          <span className={styles.logo}>
            {skill.logo}
          </span>

          <span className={styles.name}>
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default SkillsCloud;