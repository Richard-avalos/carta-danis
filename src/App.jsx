import { useState, useRef } from "react";
import Welcome from "./components/welcome";
import Letter from "./components/Letter";

export default function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPage, setCurrentPage] = useState("welcome");

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("No se pudo reproducir la música:", error);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music/cancion.mp3`}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {currentPage === "welcome" && (
        <Welcome
          onContinue={() => setCurrentPage("letter")}
          toggleMusic={toggleMusic}
          isPlaying={isPlaying}
        />
      )}

      {currentPage === "letter" && (
        <Letter
          toggleMusic={toggleMusic}
          isPlaying={isPlaying}
        />
      )}
    </>
  );
}