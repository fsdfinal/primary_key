import { useState, useRef } from "react"
import UnlockScreen from "./components/UnlockScreen"
import CinematicIntro from "./components/CinematicIntro"
import Timeline from "./components/Timeline"
import FloatingHearts from "./components/FloatingHearts"
import LoveLetter from "./components/LoveLetter"
import MiniGame from "./components/MiniGame"
import FinalMessage from "./components/FinalMessage"
function App() {
  const [stage, setStage] = useState("unlock")
  const [isMuted, setIsMuted] = useState(false)

  const audioRef = useRef(null)
  const handleUnlock = () => {
  if (audioRef.current) {
  audioRef.current.volume = 0
  audioRef.current.play()

  let vol = 0
  const fadeIn = setInterval(() => {
    if (vol < 0.4) {  // max volume level
      vol += 0.02
      audioRef.current.volume = vol
    } else {
      clearInterval(fadeIn)
    }
  }, 200)
}

    setStage("intro")
  }

  return (
    <div className="relative bg-black text-white min-h-screen overflow-hidden">

      {/* Background Music */}
   <audio
  ref={audioRef}
  loop
>
  <source src="/music/love.m4a" type="audio/mp4" />
</audio>


      <FloatingHearts />

      {/* Mute Button (only after unlock) */}
      {stage !== "unlock" && (
        <button
          onClick={() => {
            if (!audioRef.current) return
            audioRef.current.muted = !audioRef.current.muted
            setIsMuted(!isMuted)
          }}
          className="fixed top-5 right-5 z-50 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full"
        >
          {isMuted ? "Unmute 🔊" : "Mute 🔇"}
        </button>
      )}

      <div className="relative z-10">
        {stage === "unlock" && (
          <UnlockScreen onUnlock={handleUnlock} />
        )}

        {stage === "intro" && (
          <CinematicIntro onFinish={() => setStage("timeline")} />
        )}

        {stage === "timeline" && (
          <Timeline onFinish={() => setStage("letter")} />
        )}
        {stage === "letter" && (
  <LoveLetter onFinish={() => setStage("game")} />
)}

{stage === "game" && (
  <MiniGame onFinish={() => setStage("final")} />
)}

{stage === "final" && <FinalMessage />}


      </div>
    </div>
  )
}

export default App
