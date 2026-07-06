import styles from "./Projects.module.css";

import ProjectsContent from "./ProjectsContent";
import FolderPlaceholder from "./FolderPlaceholder";
import AnimatedSection from "../../components/comm/AnimatedSection/AnimatedSection";


function Projects() {
  return (
    <AnimatedSection>
    <section className={styles.projects} id="projects">

      <div className={styles.container}>

        <ProjectsContent />

        <FolderPlaceholder />

      </div>

    </section>
    </AnimatedSection>
  );
}

export default Projects;