import { motion } from "framer-motion"

export default function LoveLetter({ onFinish }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6 py-16">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative max-w-2xl bg-white text-black rounded-2xl p-10 shadow-[0_0_80px_rgba(255,0,100,0.25)]"
      >
        {/* Soft Pink Glow */}
        <div className="absolute inset-0 rounded-2xl bg-pink-400/10 blur-3xl -z-10"></div>

        <h1 className="text-3xl mb-6 font-semibold text-center">
          To My Primary Key, Karishma 💗
        </h1>

        <p className="mb-4 leading-relaxed">
          Karishma, from our first date, something just felt easy.
          Not filmy. Not dramatic. Just natural.
          Like we didn’t have to try too hard to be ourselves.
        </p>

        <p className="mb-4 leading-relaxed">
          Our second, third, and fourth dates somehow kept getting better.
          And even our random video calls?
          Those simple conversations have quietly become my favorite part of the day.
        </p>

        <p className="mb-4 leading-relaxed">
          I also need to officially acknowledge your roasting skills.
          The confidence with which you bully me and then smile like you did nothing?
          That should honestly be audited.
        </p>

        <p className="mb-4 leading-relaxed">
          And speaking of audits… as a future CA,
          I’m pretty sure you’ve already evaluated my assets,
          calculated my emotional liabilities,
          and still decided I’m worth keeping on the balance sheet.
          Respect.
        </p>

        <p className="mb-4 leading-relaxed">
          But behind all that savage energy is the most caring side of you.
          The way you check in. The way you notice when something’s off.
          The way you make sure I’m okay even when I say I am.
          That part of you means more than you probably realize.
        </p>

        <p className="mb-6 leading-relaxed">
          If life was a database, you’d be the primary key —
          everything connects back to you.
          And honestly, I wouldn’t want my system designed any other way.
        </p>

        <div className="text-center">
          <button
            onClick={onFinish}
            className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-full transition"
          >
            There’s One More Thing 🙂
          </button>
        </div>
      </motion.div>
    </div>
  )
}
