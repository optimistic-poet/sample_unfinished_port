import styles from "./Experience.module.css";
import { experiences } from "./experienceData";

function Timeline() {
  return (
    <div className={styles.timeline}>

      <div className={styles.line}></div>

      {experiences.map((item) => (

        <div
          className={styles.item}
          key={item.id}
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

        </div>

      ))}

    </div>
  );
}

export default Timeline;