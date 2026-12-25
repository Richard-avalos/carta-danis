
import { useMemo, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Music2, VolumeX, Sparkles } from "lucide-react";
import Envelope from "./Envelope";

export default function Welcome({ onContinue }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const audioRef = useRef(null);

  // Partículas de nieve
  const snowflakes = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 7 + Math.random() * 12,
        size: 2 + Math.random() * 4,
        opacity: 0.3 + Math.random() * 0.7,
      })),
    []
  );

  // Estrellas
  const stars = useMemo(
    () =>
      Array.from({ length: 45 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 75,
        delay: Math.random() * 5,
        size: 2 + Math.random() * 3,
      })),
    []
  );

  // Música
  const toggleMusic = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("No se pudo reproducir la música:", error);
    }
  };

  // Mostrar sobre
  if (showEnvelope) {
    return (
      <Envelope
        onOpen={onContinue}
      />
    );
  }

  return (
    <main className="welcome">

      {/* Fondo */}
      <div className="welcome-background" />
      <div className="background-glow" />

      {/* Luces navideñas */}
      <div className="christmas-lights">
        {Array.from({ length: 25 }, (_, i) => (
          <span
            key={i}
            className={`christmas-light light-${i % 5}`}
            style={{
              animationDelay: `${(i % 7) * 0.23}s`,
              animationDuration: `${1 + (i % 4) * 0.35}s`,
            }}
          />
        ))}
      </div>

      {/* Estrellas */}
      <div className="stars-container">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Nieve */}
      <div className="snow-container">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: `${flake.left}%`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
            }}
          />
        ))}
      </div>

      {/* Contenido principal */}
      <section className="welcome-content">

        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="welcome-title"
        >
          <span className="christmas-title">
            Feliz <span>Navidad</span>
          </span>

          <span className="danis-title">
            Danis
          </span>
        </motion.h1>

        <motion.div
          className="golden-divider"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 110, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        />

        <motion.p
          className="welcome-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
        >
          Me habría encantado poder entregarte esta carta en persona,
          pero quise aprovechar un poquito mis habilidades para crear
          algo diferente, hecho especialmente para ti. Espero que
          disfrutes este pequeño detalle tanto como yo disfruté preparándolo.
        </motion.p>

        {/* Botón para mostrar el sobre */}
        <motion.button
          className="welcome-button"
          onClick={() => setShowEnvelope(true)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>Abrir carta</span>
          <Sparkles size={17} />
        </motion.button>

      </section>

      {/* Control de música */}
      <motion.button
        className="music-button"
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
      >
        {isPlaying ? <Music2 size={19} /> : <VolumeX size={19} />}
        <span>
          {isPlaying ? "Música activada" : "Activar música"}
        </span>
      </motion.button>

      <audio
        ref={audioRef}
        src="/music/christmas.mp3"
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
      />

    </main>
  );
}
