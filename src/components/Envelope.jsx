
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import Letter from "./Letter";

export default function Envelope({ onOpen, onContinue,  toggleMusic,
  isPlaying }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);

    // Esperar a que termine la animación
    setTimeout(() => {
      onOpen();
    }, 2200);
  };

  return (
    <main className="envelope-screen">

      {/* Fondo */}
      <div className="welcome-background" />
      <div className="background-glow" />

      {/* Nieve */}
      <div className="snow-container">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${7 + Math.random() * 8}s`,
              width: "3px",
              height: "3px",
            }}
          />
        ))}
      </div>

      <motion.div
        className="envelope-content"
        initial={{ opacity: 0, y: 40, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9 }}
      >

        <motion.p
          className="envelope-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          UN PEQUEÑO DETALLE PARA TI
        </motion.p>

        {/* Sobre */}
        <div className="envelope-scene">

          <motion.div
            className="envelope"
            animate={opened ? { y: 20 } : { y: 0 }}
          >

            {/* Parte trasera */}
            <div className="envelope-back" />

            {/* Carta */}
            <motion.div
  className="envelope-letter"
  initial={{ y: 0, zIndex: 3 }}
  animate={
    opened
      ? { y: -175, scale: 1.05, zIndex: 7 }
      : { y: 0, scale: 1, zIndex: 3 }
  }
  transition={{
    duration: 1.1,
    delay: opened ? 0.7 : 0,
    ease: "easeInOut",
  }}
>
              <span className="letter-title">
                Para Danis
              </span>

              <div className="letter-line" />

              <span className="letter-subtitle">
                Con mucho cariño ♡
              </span>
            </motion.div>

            {/* Solapa */}
            <motion.div
              className="envelope-flap"
              animate={
                opened
                  ? { rotateX: 180 }
                  : { rotateX: 0 }
              }
              transition={{
                duration: 0.8,
                ease: "easeInOut",
              }}
            />

            {/* Frente del sobre */}
            <div className="envelope-front" />

            {/* Sello */}
            <AnimatePresence>
              {!opened && (
                <motion.div
                  className="envelope-seal"
                  exit={{
                    scale: 0,
                    opacity: 0,
                    rotate: 90,
                  }}
                  transition={{ duration: 0.35 }}
                >
                  ♥
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>

        </div>

        {/* Texto inferior */}
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              className="envelope-instructions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <p>Hay algo especial esperando por ti</p>

              <motion.button
                className="envelope-button"
                onClick={handleOpen}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                Abrir sobre
                <Sparkles size={16} />
              </motion.button>
            </motion.div>
          ) : (
            <motion.p
              className="envelope-opening-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Con cariño, para ti...
            </motion.p>
          )}
        </AnimatePresence>

      </motion.div>

    </main>
  );
}
