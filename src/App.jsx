import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [showLove, setShowLove] = useState(false);
  const audioRef = useRef(null);

  const handleClick = () => {
    setShowLove(true);
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const hearts = Array.from({ length: 25 });

  return (
    <div className="container">
      <h1 className="title">Hey Chinnu ❤️</h1>

      <button onClick={handleClick}>
        Click Me 💌
      </button>

      {showLove && (
        <h2 className="love-text">
          I Love You So Much Chinnu 💖❤️
        </h2>
      )}

      {/* Audio */}
      <audio ref={audioRef} src="/chinnu.mp3" />

      {/* Floating Hearts */}
      {hearts.map((_, i) => (
        <div
          key={i}
          className="heart"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 4 + Math.random() * 4 + "s",
            fontSize: 20 + Math.random() * 30 + "px",
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}

export default App;