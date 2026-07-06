import { useState } from "react";

import MainLayout from "./layouts/MainLayout";
import Prologue from "./screens/Prologue";
import Portfolio from "./screens/Portfolio";
import SmoothScroll from "./components/comm/SmoothScroll/SmoothScroll";

function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  console.log("showPortfolio =", showPortfolio);

  return (
    <MainLayout>
      {showPortfolio ? (
        <Portfolio />
      ) : (
        <Prologue
          onBegin={() => {
            console.log("Setting showPortfolio true");
            setShowPortfolio(true);
          }}
        />
      )}
      
    </MainLayout>
  );
}

export default App;