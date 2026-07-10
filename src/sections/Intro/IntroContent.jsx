import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "./introVariants";

function IntroContent({ title, subtitle }) {
  return (
  <>
    <motion.p
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="chapter text-[var(--highlight)] mb-8 text-center"
    >
      PROLOGUE
    </motion.p>

    <AnimatePresence mode="wait">
      <motion.h1
        key={title}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="
          text-[52px]
          md:text-[64px]
          xl:text-[72px]
          font-bold
          leading-[1.05]
          tracking-tight
          text-center
          text-[var(--text)]
        "
      >
        &ldquo;{title}
        <br />
        {subtitle}&rdquo;
      </motion.h1>
    </AnimatePresence>
  </>
);
}

export default IntroContent;