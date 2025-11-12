import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [padId, setPadId] = useState("");

  // 🔊 Click handler
  const handleClick = (event) => {
    const pad = event.currentTarget; // safer than event.target.closest()
    const audio = pad.querySelector(".clip");

    // update display text
    setPadId(pad.id);

    // play sound
    try {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } catch (err) {
      console.log(err);
    }
  };

  // 🎹 Keyboard support
  const handleKeyPress = (event) => {
    const key = event.key.toUpperCase();
    const audio = document.getElementById(key);
    if (audio) {
      const pad = audio.parentElement;
      setPadId(pad.id);
      try {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } catch (err) {
        console.log(err);
      }
    }
  };

  // attach listener once
  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, []);

  return (
    <div className="App">
      <h3 style={{textAlign: 'center'}}>Drum Machine</h3>
      <div id="drum-machine">
        
        <div id="display">
          <div id="src">{padId || "Press or Click a Pad"}</div>

        <div className="drum-container">
          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Heater-1">
            Q
            <audio
              className="clip"
              id="Q"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Heater-2">
            W
            <audio
              className="clip"
              id="W"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Heater-3">
            E
            <audio
              className="clip"
              id="E"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Heater-4">
            A
            <audio
              className="clip"
              id="A"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Clap">
            S
            <audio
              className="clip"
              id="S"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Open-HH">
            D
            <audio
              className="clip"
              id="D"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Kick-n'-Hat">
            Z
            <audio
              className="clip"
              id="Z"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Kick">
            X
            <audio
              className="clip"
              id="X"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3"
            ></audio>
          </div>

          <div className="drum-pad btn btn-primary" onClick={handleClick} id="Closed-HH">
            C
            <audio
              className="clip"
              id="C"
              src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3"
            ></audio>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
