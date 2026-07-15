import { Star, Quote } from 'lucide-react'

export default function TestimonialCard({
  name,
  role,
  image,
  text,
}) {
  return (
    <div
      className="
        bnmi-font-body
        min-w-[420px] max-w-[420px]
        rounded-2xl
        p-7
        transition-all duration-300
        border border-white/10
        bg-[rgba(247,239,230,0.05)]
        backdrop-blur-[18px]
        shadow-[0_20px_50px_rgba(0,0,0,0.35)]
        hover:-translate-y-1
        hover:border-[#D7A98A]/30
      "
    >
      {/* Top Row */}
      <div className="flex justify-between items-center mb-5">
        {/* Stars */}
        <div className="flex gap-1 text-[#C08B6A]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={15} fill="#C08B6A" strokeWidth={0} />
          ))}
        </div>

        {/* Image */}
        {image && image !== '' && (
          <img
            src={image}
            alt={name || 'student'}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#C08B6A]/40 shadow"
          />
        )}
      </div>

      {/* Text */}
      <div className="relative mb-7">
        <Quote
          size={34}
          className="absolute -top-2 -left-1 text-[#C08B6A]/15"
          fill="currentColor"
          strokeWidth={0}
        />

        <p className="relative text-[#D9C7BE] text-[15px] leading-relaxed pl-7">
          {text}
        </p>
      </div>

      {/* Name + Role */}
      <div className="border-t border-white/10 pt-4">
        <h3 className="bnmi-font-display text-lg font-semibold text-[#F7EFE6]">
          {name || 'Student Name'}
        </h3>
        <p className="text-sm text-[#C08B6A] font-medium mt-0.5">
          {role || 'Student'}
        </p>
      </div>
    </div>
  )
}
