import styles from "./Skills.module.css";

import SkillsContent from "./SkillsContent";
import SkillsCloud from "./SkillsCloud";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";
import LogoLoop from "./reactbits/LogoLoop";

import {
  SiReact, SiPython, SiDocker, SiTensorflow, SiGit,
  SiOpencv, SiPostgresql, SiMongodb, SiNodedotjs, SiCplusplus
} from "react-icons/si";

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiPython />, title: "Python", href: "https://python.org" },
  { node: <SiDocker />, title: "Docker", href: "https://docker.com" },
  { node: <SiTensorflow />, title: "TensorFlow", href: "https://tensorflow.org" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiOpencv />, title: "OpenCV", href: "https://opencv.org" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://postgresql.org" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://mongodb.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiCplusplus />, title: "C++", href: "https://isocpp.org" },
];

function Skills() {
  return (
    <AnimatedSection>
    <section className={styles.skills} id="skills">

      <div className={styles.container}>

        <SkillsContent />

        <SkillsCloud />

        <div className={styles.logoLoopWrapper}>
          <LogoLoop
            logos={techLogos}
            speed={60}
            direction="left"
            logoHeight={40}
            gap={48}
            pauseOnHover
            fadeOut
            fadeOutColor="#071422"
            scaleOnHover
            ariaLabel="Technologies I work with"
          />
        </div>

      </div>

    </section>
    </AnimatedSection>
  );
}

export default Skills;
