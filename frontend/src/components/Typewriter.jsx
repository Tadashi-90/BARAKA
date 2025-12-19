import { useEffect, useState } from "react"

export default function Typewriter({ text, speed = 50, className = "" }) {
  const [display, setDisplay] = useState("")
  useEffect(() => {
    let i = 0
    setDisplay("")
    const id = setInterval(() => {
      i += 1
      setDisplay(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])
  return <span className={className}>{display}</span>
}

