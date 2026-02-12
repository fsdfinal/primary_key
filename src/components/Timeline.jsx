import { useState } from "react"
import { motion } from "framer-motion"
import { memories } from "../data/memories"

export default function Timeline({ onFinish }) {
  const [selectedMemory, setSelectedMemory] = useState(null)

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">

      <h1 className="text-4xl text-center mb-16">
        Our Journey Together ❤️
      </h1>

      <div className="relative border-l border-pink-500 max-w-2xl mx-auto">

        {memories.map((memory) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 ml-6 cursor-pointer"
            onClick={() => setSelectedMemory(memory)}
          >
            <div className="absolute w-4 h-4 bg-pink-500 rounded-full -left-2.5 mt-2"></div>

            <h2 className="text-xl font-semibold">
              {memory.title}
            </h2>

            <p className="text-sm text-gray-400">
              {memory.date}
            </p>
          </motion.div>
        ))}
      </div>

     {selectedMemory && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center px-6 z-50"
    onClick={() => setSelectedMemory(null)}
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative bg-black rounded-2xl p-6 max-w-md w-full text-white shadow-[0_0_60px_rgba(255,0,100,0.4)]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Pink Glow Background */}
      <div className="absolute inset-0 rounded-2xl bg-pink-500/10 blur-2xl -z-10"></div>

      <h2 className="text-2xl font-semibold mb-4 text-center">
        {selectedMemory.title}
      </h2>

      {/* Image with Soft Zoom */}
      <motion.img
        src={selectedMemory.image}
        alt={selectedMemory.title}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
        className="rounded-xl mb-4 w-full h-64 object-cover"
      />

      <p className="text-center text-gray-300 mb-4">
        {selectedMemory.description}
      </p>

      <div className="text-center">
        <button
          onClick={() => setSelectedMemory(null)}
          className="px-4 py-2 bg-pink-500 hover:bg-pink-600 rounded-full"
        >
          Close ❤️
        </button>
      </div>
    </motion.div>
  </motion.div>
)}


      <div className="text-center mt-16">
        <button
          onClick={onFinish}
          className="px-6 py-3 bg-pink-500 rounded-full hover:bg-pink-600"
        >
          Continue ❤️
        </button>
      </div>

    </div>
  )
}
