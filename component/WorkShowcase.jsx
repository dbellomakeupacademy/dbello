"use client"

import { useEffect, useState } from "react"
import { databases } from "@/lib/appwrite"
import { useRouter } from "next/navigation"
import { Query } from "appwrite"
import { ArrowUpRight } from "lucide-react"

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID
const COLLECTION = "course_categories"
const BUCKET_ID = "6a44e849001ad5b7cc0b" // change if your bucket id is different

// Signature motif: shade trail (real swatches from design system)
const SHADE_SWATCHES = [
  "#F2DED0",
  "#E7C6B4",
  "#D9A98A",
  "#C4876A",
  "#B6704F",
  "#8B5A45",
  "#7A4A36",
  "#9C6B4E",
  "#DDB08F",
  "#EAD1BE",
]

function ShadeTrail({ size = 420, offset = { x: -130, y: -110 } }) {
  const radius = size / 2 - 10

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        width: size,
        height: size,
        top: `${offset.y}px`,
        right: `${offset.x}px`,
      }}
    >
      {SHADE_SWATCHES.map((color, i) => {
        const angle = (360 / SHADE_SWATCHES.length) * i
        return (
          <div
            key={color + i}
            className="absolute top-1/2 left-1/2"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            <div
              className="absolute rounded-full"
              style={{
                top: -radius,
                left: -9,
                width: 18,
                height: 18,
                background: color,
                border: "2px solid rgba(247,239,230,0.18)",
                boxShadow: "0 4px 12px rgba(0,0,0,.35)",
              }}
            />
          </div>
        )
      })}
    </div>
  )
}

export default function WorkShowcase() {
  const [categories, setCategories] = useState([])
  const router = useRouter()

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      if (!databases || !DATABASE_ID) return // FIX

      const res = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION,
        [Query.orderAsc("$createdAt")]
      )

      setCategories(res.documents)
    } catch (error) {
      console.error("Categories load failed:", error)
    }
  }

  const getImage = (imageId) => {
    if (!imageId) return ""

    return `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${imageId}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`
  }

  return (
    <section className="bnmi-font-body relative py-28 overflow-hidden bg-[#1B1113]">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display{
          font-family:'Fraunces', Georgia, serif;
          font-optical-sizing:auto;
        }

        .bnmi-font-body{
          font-family:'Manrope', system-ui, sans-serif;
        }

        @keyframes heroFade{
          from{ opacity:0; transform:translateY(30px); }
          to{ opacity:1; transform:translateY(0); }
        }

        .heroFade{
          animation: heroFade .8s cubic-bezier(.2,.9,.3,1) both;
        }

        .glass-card{
          backdrop-filter: blur(18px);
          background: rgba(247,239,230,0.05);
          border: 1px solid rgba(247,239,230,0.08);
        }

        @media (prefers-reduced-motion: reduce){
          .heroFade{ animation:none !important; opacity:1; }
        }
      `}</style>

      {/* Soft rose-gold radial glows */}
      <div
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-[170px] opacity-[0.14] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(192,139,106,1) 0%, transparent 70%)",
        }}
      />

      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[180px] opacity-[0.09] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(192,139,106,1) 0%, transparent 70%)",
        }}
      />

      {/* Faint accent grid texture (rose-gold) */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(192,139,106,1) 1px, transparent 1px), linear-gradient(90deg, rgba(192,139,106,1) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        {/* Signature shade trail motif */}
        <ShadeTrail size={420} offset={{ x: -130, y: -110 }} />

        {/* HEADING */}
        <div className="text-center mb-16 heroFade">
          <span className="inline-flex items-center gap-3 text-[#C08B6A] font-medium uppercase tracking-[0.28em] text-[11px] mb-5">
            Latest Work
          </span>

          <h2 className="bnmi-font-display text-4xl md:text-6xl font-bold text-[#F7EFE6] leading-tight">
            Project & Course <br />
            <span className="text-[#C08B6A]">Showcase</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((item, index) => (
            <div
              key={item.$id}
              onClick={() => router.push(`/courses/${item.slug}`)}
              className="
                glass-card
                group
                relative
                overflow-hidden
                rounded-lg
                cursor-pointer
                transition-colors
                duration-500
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#C08B6A]/70
              "
              style={{ animationDelay: `${index * 0.08}s` }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  router.push(`/courses/${item.slug}`)
                }
              }}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#1B1113]">
                <img
                  src={getImage(item.imageId)}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.9,.3,1)] group-hover:scale-[1.06]"
                />

                {/* Permanent bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1113] via-[#1B1113]/20 to-transparent" />
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 bg-[#1B1113]/70 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <div
                  className="
                    absolute
                    top-6
                    right-6
                    w-12
                    h-12
                    rounded-full
                    border
                    border-[#C08B6A]/40
                    bg-[#1B1113]/60
                    flex
                    items-center
                    justify-center
                    opacity-0
                    -translate-y-2
                    group-hover:opacity-100
                    group-hover:translate-y-0
                    transition-all
                    duration-500
                  "
                >
                  <ArrowUpRight size={20} className="text-[#C08B6A]" />
                </div>


                <div className="absolute bottom-8 left-8 right-8">
                  <h4 className="bnmi-font-display font-bold text-xl tracking-wide text-[#F7EFE6]">
                    {item.name}
                  </h4>
                  <p className="text-[#C08B6A] text-sm mt-2">{item.subtitle}</p>
                </div>
              </div>

              {/* Always-visible label */}
              <div className="absolute bottom-6 left-6 right-6 group-hover:opacity-0 transition-opacity duration-300">
                <h4 className="bnmi-font-display font-semibold text-lg text-[#F7EFE6]">
                  {item.name}
                </h4>
              </div>

              {/* subtle accent border on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-lg border border-transparent group-hover:border-[#D7A98A]/30 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

