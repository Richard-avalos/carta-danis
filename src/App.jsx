
import { useState } from "react";
import Welcome from "./components/welcome";
import Letter from "./components/Letter";

function App() {
  const [showLetter, setShowLetter] = useState(false);

  return (
    <>
      {!showLetter ? (
        <Welcome onContinue={() => setShowLetter(true)} />
      ) : (
        <Letter />
      )}
    </>
  );
}

export default App;
