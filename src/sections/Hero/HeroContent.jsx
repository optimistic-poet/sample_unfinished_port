import styles from "./Hero.module.css";
import { heroData } from "./heroData";

function HeroContent() {
  return (
    <div className={styles.content}>

      <p className={styles.chapter}>
        CHAPTER I
      </p>

      <h1 className={styles.heading}>
        <span>{heroData.greeting}</span>

        <br />

        <span>{heroData.name}</span>
      </h1>

      <h2 className={styles.role}>
        {heroData.role}
      </h2>

      <p className={styles.description}>
        {heroData.description}
      </p>

      
    </div>
  );
}

export default HeroContent;