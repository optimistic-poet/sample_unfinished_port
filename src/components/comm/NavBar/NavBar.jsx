import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./NavBar.module.css";

const chapters = [
  { id: "hero", label: "I" },
  { id: "skills", label: "II" },
  { id: "projects", label: "III" },
  { id: "experience", label: "IV" },
  { id: "contact", label: "V" },
  { id: "ending", label: "Epilogue" },
];

function NavBar() {
  const [active, setActive] = useState("hero");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    const heroObserver = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.3 }
    );

    const sections = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter(Boolean);

    sections.forEach((el) => observer.observe(el));

    const heroEl = document.getElementById("hero");
    if (heroEl) heroObserver.observe(heroEl);

    return () => {
      sections.forEach((el) => observer.unobserve(el));
      if (heroEl) heroObserver.unobserve(heroEl);
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className={styles.nav}
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          role="navigation"
          aria-label="Chapter navigation"
        >
          <div className={styles.inner}>
            {chapters.map((ch) => (
              <button
                key={ch.id}
                className={`${styles.item} ${active === ch.id ? styles.active : ""}`}
                onClick={() => scrollTo(ch.id)}
                aria-label={`Go to ${ch.label === "Epilogue" ? "Epilogue" : `Chapter ${ch.label}`}`}
                aria-current={active === ch.id ? "true" : undefined}
              >
                <span className={styles.dot} />
                <span className={styles.label}>{ch.label}</span>
              </button>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

export default NavBar;
