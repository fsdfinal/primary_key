import { useEffect, useState } from "react"

export default function MiniGame({ onFinish }) {
  const [basketX, setBasketX] = useState(window.innerWidth / 2)
  const [hearts, setHearts] = useState([])
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState("")

  const messages = [
    "Karishma is auditing your reflexes 👀",
    "Future CA detected ❤️",
    "Balance sheet of hearts increasing 📊",
    "Roasting skills loading... 🔥",
    "Emotional assets secured 💗",
    "Approved by Ms. Karishma herself ✨",
    "Primary key energy detected 💾",
    "No liabilities, only vibes 😌"
  ]

  // Move basket
  useEffect(() => {
    const move = (e) => setBasketX(e.clientX)
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  // Generate hearts
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), x: Math.random() * window.innerWidth, y: 0 }
      ])
    }, 800)

    return () => clearInterval(interval)
  }, [])

  // Falling logic
  useEffect(() => {
    const fall = setInterval(() => {
      setHearts((prev) =>
        prev
          .map((heart) => ({ ...heart, y: heart.y + 5 }))
          .filter((heart) => {
            if (
              heart.y > window.innerHeight - 120 &&
              heart.x > basketX - 60 &&
              heart.x < basketX + 60
            ) {
              setScore((s) => {
                const newScore = s + 1
                setMessage(messages[newScore % messages.length])
                return newScore
              })
              return false
            }
            return heart.y < window.innerHeight
          })
      )
    }, 30)

    return () => clearInterval(fall)
  }, [basketX])

  // Win condition
  useEffect(() => {
    if (score >= 10) {
      setTimeout(onFinish, 1500)
    }
  }, [score])

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden text-white">

      <h1 className="absolute top-6 w-full text-center text-2xl">
        Catch 10 Hearts for Karishma ❤️
      </h1>

      <h2 className="absolute top-16 w-full text-center text-lg">
        Score: {score}
      </h2>

      {/* Dynamic Message */}
      {message && (
        <div className="absolute top-24 w-full text-center text-pink-400 text-lg animate-pulse">
          {message}
        </div>
      )}

      {/* Falling Hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-2xl"
          style={{ left: heart.x, top: heart.y }}
        >
          ❤️
        </div>
      ))}

      {/* Basket */}
      <div
        className="absolute bottom-10 text-5xl"
        style={{ left: basketX - 30 }}
      >
        🧺
      </div>

      {score >= 10 && (
        <div className="absolute inset-0 flex items-center justify-center bg-black text-4xl">
          Karishma Approved ✅
        </div>
      )}
    </div>
  )
}
