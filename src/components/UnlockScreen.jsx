import { useState } from "react"
import { motion } from "framer-motion"

export default function UnlockScreen({ onUnlock }) {
  const [password, setPassword] = useState("")
  const correctPassword = "1003" // Example: 23 July (change to yours)

  const handleSubmit = () => {
    if (password === correctPassword) {
      onUnlock()
    } else {
      alert("Wrong again?? 😭 It’s literally just my birthday (DDMM). Try harder, Karishma.")
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl text-center border border-pink-500/30"
      >
        <h1 className="text-2xl mb-2">
          Security Check 🔐
        </h1>

        <p className="text-sm mb-6 text-pink-300">
          Enter my birthday (just DDMM).  
          Yes Karishma… this is your test.
        </p>

        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          maxLength={4}
          className="p-2 rounded text-white bg-black/30 text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-pink-500"
          placeholder="DDMM"
        />

        <button
          onClick={handleSubmit}
          className="block mt-4 px-6 py-2 bg-pink-500 rounded hover:bg-pink-600 transition"
        >
          Unlock (If You Remember 😌)
        </button>
      </motion.div>
    </div>
  )
}
