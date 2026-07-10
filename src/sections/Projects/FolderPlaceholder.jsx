import { useState } from 'react';
import styles from "./Projects.module.css";
import Folder from './reactbits/Folder';
import { projects } from './projectsData';

function FolderPlaceholder() {
  const [selectedProject, setSelectedProject] = useState(null);

  const paperItems = projects.map((project) => (
    <div
      className={styles.paperContent}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedProject(project);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
          setSelectedProject(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.title}`}
    >
      <p className={styles.paperTitle}>{project.title}</p>
      <p className={styles.paperSub}>{project.subtitle}</p>
    </div>
  ));

  return (
    <div className={styles.folderWrapper}>
      <Folder
        color="#FF6B6B"
        size={2.5}
        items={paperItems}
        className={styles.customFolder}
      />

      <p className={styles.folderText}>
        Click the folder to explore my projects
      </p>

      {selectedProject && (
        <div
          className={styles.overlay}
          onClick={() => setSelectedProject(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setSelectedProject(null);
          }}
          tabIndex={0}
          role="dialog"
          aria-label={`${selectedProject.title} details`}
        >
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeBtn}
              onClick={() => setSelectedProject(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
            <p className={styles.modalSub}>{selectedProject.subtitle}</p>

            <div className={styles.modalTech}>
              {selectedProject.tech.map((t) => (
                <span key={t} className={styles.techTag}>{t}</span>
              ))}
            </div>

            <p className={styles.modalDesc}>{selectedProject.description}</p>

            <div className={styles.modalLinks}>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.modalLink}
              >
                GitHub →
              </a>
              <a
                href={selectedProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.modalLink}
              >
                Live Demo →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FolderPlaceholder;
