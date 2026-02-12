import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"

export default function CinematicIntro({ onFinish }) {
 const lines = [
  "Okay Karishma, don’t roast this yet.",
  "Just give me 2 minutes.",
  "I tried to build something special.",
  "Because you kinda are."
]


  const [visibleLines, setVisibleLines] = useState([])
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    lines.forEach((line, index) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line])
      }, index * 2500)
    })
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white text-center px-6">

      {visibleLines.map((line, index) => (
        <motion.h1
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-2xl md:text-4xl mb-6 font-light tracking-wide"
        >
          {line}
        </motion.h1>
      ))}

      {visibleLines.length === lines.length && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          onClick={onFinish}
          className="mt-8 px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-full text-lg shadow-lg"
        >
          Begin Our Story ❤️
        </motion.button>
      )}
    </div>
  )
}
