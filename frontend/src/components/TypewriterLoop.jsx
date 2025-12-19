import { useEffect, useState } from "react"

export default function TypewriterLoop({
  phrases = [],
  speed = 50,
  deleteSpeed = 40,
  pauseMs = 1200,
  className = ""
}) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!phrases.length) return
    const current = phrases[phraseIndex]
    let timeout
    if (!deleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => setCharIndex(charIndex + 1), speed)
      } else {
        timeout = setTimeout(() => setDeleting(true), pauseMs)
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex(charIndex - 1), deleteSpeed)
      } else {
        timeout = setTimeout(() => {
          setDeleting(false)
          setPhraseIndex((phraseIndex + 1) % phrases.length)
        }, 250)
      }
    }
    return () => clearTimeout(timeout)
  }, [phrases, phraseIndex, charIndex, deleting, speed, deleteSpeed, pauseMs])

  const text = phrases.length ? phrases[phraseIndex].slice(0, charIndex) : ""
  return <span className={className}>{text}</span>
}

