import styles from "./Hero.module.css";
import HeroContent from "./HeroContent";
import HeroLanyard from "./HeroLanyard";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";

function Hero() {
  return (
    <AnimatedSection>
    <section className={styles.hero} id="hero">
      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>
          <HeroContent />
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.right}>
          <HeroLanyard />
        </div>

      </div>

      <div className={styles.scrollIndicator}>
        <span>↓</span>
      </div>
    </section>
    </AnimatedSection>
  );
}

export default Hero;