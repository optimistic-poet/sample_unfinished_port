import Hero from "../sections/Hero/Hero";
import Skills from "../sections/Skills/Skills";
import Projects from "../sections/Projects/Projects";
import Experience from "../sections/Experience/Experience";
import Contact from "../sections/Contact/Contact";
import Ending from "../sections/Ending/Ending";
import NavBar from "../components/comm/NavBar/NavBar";

function Portfolio() {
  console.log("Portfolio mounted");

  return (
    <>
      <NavBar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Ending />
    </>
  );
}

export default Portfolio;