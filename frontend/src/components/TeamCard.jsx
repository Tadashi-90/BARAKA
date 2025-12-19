export default function TeamCard({ name, role, description, image, email, phone, phones = [], facebook, linkedin, twitter }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-5 flex items-center gap-6">
      <div className="shrink-0">
        <div className="p-1.5 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-500 to-amber-600">
          <img src={image} alt={name} className="h-20 w-20 rounded-full object-cover bg-neutral-200" />
        </div>
      </div>
      <div>
        <div className="text-2xl md:text-3xl font-semibold text-neutral-900 leading-tight">{name}</div>
        <div className="mt-1 text-amber-600 font-semibold">{role}</div>
        <p className="mt-3 text-neutral-600">{description}</p>
        {email && <div className="mt-3 text-sm text-neutral-700">Email: {email}</div>}
        {phones.length > 0 ? (
          <div className="text-sm text-neutral-700">
            Phone: {phones.join(" / ")}
          </div>
        ) : (
          phone && <div className="text-sm text-neutral-700">Phone: {phone}</div>
        )}
        <div className="mt-4 flex items-center gap-3">
          {facebook && (
            <a href={facebook} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-300 px-2.5 py-1 text-sm text-neutral-700 hover:border-amber-600 hover:text-amber-700">
              f
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-300 px-2.5 py-1 text-sm text-neutral-700 hover:border-amber-600 hover:text-amber-700">
              in
            </a>
          )}
          {twitter && (
            <a href={twitter} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-300 px-2.5 py-1 text-sm text-neutral-700 hover:border-amber-600 hover:text-amber-700">
              x
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
