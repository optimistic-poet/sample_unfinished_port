import styles from "./Projects.module.css";

function FolderPlaceholder() {
  return (
    <div className={styles.folderContainer}>

      <div className={styles.folder}>

        <div className={styles.folderIcon}>
          📁
        </div>

      </div>

      <p className={styles.folderText}>
        Click to explore my projects
      </p>

    </div>
  );
}

export default FolderPlaceholder;