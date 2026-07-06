import styles from "./Hero.module.css";

function HeroLanyard() {
  return (
    <div className={styles.lanyardContainer}>
      <div className={styles.rope}></div>

      <div className={styles.idCard}>
        <div className={styles.avatar}>
          <span>👩🏻</span>
        </div>

        <div className={styles.cardBody}>
          <p className={styles.cardName}>
            YASHI SINGH
          </p>

          <p className={styles.cardRole}>
            AI / ML ENGINEER
          </p>

          <div className={styles.divider}></div>

          <div className={styles.skills}>
            <span>Python</span>
            <span>React</span>
            <span>ML</span>
          </div>

          <div className={styles.cardFooter}>
            JIIT NOIDA
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroLanyard;