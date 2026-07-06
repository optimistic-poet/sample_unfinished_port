import { useEffect, useState } from "react";
import Container from "../../components/comm/Container/Container";
import IntroContent from "./IntroContent";
import { introStages } from "./introData";

function Intro({ onBegin }) {
  const [currentStage, setCurrentStage] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const firstTimer = setTimeout(() => {
      setCurrentStage(1);
    }, 2000);

    const secondTimer = setTimeout(() => {
      setShowButton(true);
    }, 3000);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(secondTimer);
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center">
      <Container>
        <div className="max-w-[760px] -translate-y-16">

          <IntroContent
            title={introStages[currentStage].title}
            subtitle={introStages[currentStage].subtitle}
          />

         <button
  onClick={() => {
    console.log("Button clicked");
    console.log("typeof onBegin:", typeof onBegin);
    console.log("value:", onBegin);

    if (typeof onBegin === "function") {
      onBegin();
    } else {
      console.error("onBegin is NOT a function");
    }
  }}
  className="
    mt-20
    text-lg
    text-[var(--highlight)]
    hover:translate-x-2
    duration-300
    transition-all
  "
>
  Begin Journey →
</button>

        </div>
      </Container>
    </section>
  );
}

export default Intro;