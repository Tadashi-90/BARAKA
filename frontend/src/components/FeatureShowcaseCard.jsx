export default function FeatureShowcaseCard({ title, desc, variant = "blue" }) {
  const base = "relative overflow-hidden rounded-[28px] p-6 text-white"
  const variants = {
    blue: "bg-gradient-to-br from-orange-500 via-yellow-400 to-orange-600",
    white: "bg-gradient-to-br from-white via-white to-gray-100 text-neutral-900",
    gray: "bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300 text-neutral-900",
    black: "bg-gradient-to-br from-neutral-900 via-neutral-950 to-black"
  }
  const deco =
    variant === "white" || variant === "gray"
      ? "from-white/60 via-white/20"
      : "from-white/20 via-white/10"
  const isLight = variant === "white" || variant === "gray"
  const titleColor = isLight ? "text-neutral-900" : "text-white"
  const bodyColor = isLight ? "text-neutral-700" : "text-white/90"
  const headerBorder = isLight ? "border-neutral-300" : "border-white/20"
  const headerBg = isLight ? "bg-white/40" : "bg-white/10"
  return (
    <div className={`${base} ${variants[variant]}`}>
      <div className={`absolute inset-0 bg-gradient-to-b ${deco} to-transparent`} />
      <div className="relative">
        <div className={`rounded-[20px] h-28 w-full ${headerBg} border ${headerBorder}`} />
        <h3 className={`mt-6 text-2xl font-semibold ${titleColor}`}>{title}</h3>
        <p className={`mt-3 ${bodyColor}`}>{desc}</p>
        <button
          className={`mt-6 rounded-full px-4 py-2 ${
            variant === "white" || variant === "gray"
              ? "bg-neutral-900 text-white"
              : "bg-white text-neutral-900"
          }`}
        >
          Learn more
        </button>
      </div>
    </div>
  )
}
