import styles from "./Ending.module.css";

function EndingContent() {
  return (
    <>

      <p className={styles.chapter}>
        EPILOGUE
      </p>

      <h2 className={styles.quote}>
        &ldquo;Every story has a beginning.
        <br />
        I hope this is where ours starts.&rdquo;
      </h2>

      <p className={styles.footer}>
        Thank you for taking the time to explore my journey.
      </p>

    </>
  );
}

export default EndingContent;