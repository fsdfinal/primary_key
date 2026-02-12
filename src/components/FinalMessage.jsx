import { useEffect, useState } from "react"

export default function FinalMessage() {
  const message = `
Karishma...

If you’ve made it this far,
it means you caught every heart.

But the truth is —
you’ve been catching mine since the beginning.

Through every date,
every late night call,
every roast you delivered so confidently…

you’ve made life lighter.

You’re ambitious.
You’re caring.
You’re dangerous with comebacks.
And somehow still the softest person I know.

So here’s what I really wanted to say —

This isn’t just a cute website.
It’s just a small reflection
of how special you are to me.

And if you’re willing…

Let’s keep building this story.
One date.
One memory.
One chapter at a time.

This boy loves you a lot

- Ankit 
`

  const [displayedText, setDisplayedText] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < message.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + message[index])
        setIndex(index + 1)
      }, 35)

      return () => clearTimeout(timeout)
    }
  }, [index])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 text-center">
      <div className="max-w-3xl text-white whitespace-pre-line text-lg md:text-xl leading-relaxed shadow-[0_0_120px_rgba(255,0,120,0.25)] p-8 rounded-xl">
        {displayedText}
      </div>
    </div>
  )
}
