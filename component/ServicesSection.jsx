'use client'

import { useEffect, useState } from 'react'
import { databases } from '@/lib/appwrite'
import { Query } from 'appwrite'
import { motion } from 'framer-motion'

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID
const COLLECTION_ID = 'services'

const SHADE_SWATCHES = [
  '#F2DED0',
  '#E7C6B4',
  '#D9A98A',
  '#C4876A',
  '#B6704F',
  '#8B5A45',
  '#7A4A36',
  '#9C6B4E',
  '#DDB08F',
  '#EAD1BE',
]

function ShadeTrail({ size = 420 }) {
  const radius = size / 2 - 10

  return (
    <div
      className="absolute pointer-events-none opacity-[0.35]"
      style={{ width: size, height: size }}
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
                left: -8,
                width: 16,
                height: 16,
                background: color,
                border: '2px solid rgba(247,239,230,0.18)',
                boxShadow: '0 4px 12px rgba(0,0,0,.35)',
              }}
            />
          </div>
        )
      })}
    </div>
  )
}

export default function ServicesSection() {
  const [services, setServices] = useState([])

  /* ================= FETCH ================= */
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
          Query.orderAsc('order'),
          Query.limit(100),
        ])
        setServices(res.documents)
      } catch (error) {
        console.error(error)
      }
    }

    fetchServices()
  }, [])

  return (
    <section className="bnmi-font-body relative py-28 overflow-hidden bg-[#1B1113]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display{
          font-family:'Fraunces',Georgia,serif;
          font-optical-sizing:auto;
        }

        .bnmi-font-body{
          font-family:'Manrope',system-ui,sans-serif;
        }

        @keyframes heroFade{
          from{ opacity:0; transform:translateY(30px); }
          to{ opacity:1; transform:translateY(0); }
        }

        .heroFade{
          animation:heroFade .8s cubic-bezier(.2,.9,.3,1) both;
        }

        .glass-card{
          backdrop-filter:blur(18px);
          background:rgba(247,239,230,.05);
          border:1px solid rgba(247,239,230,.08);
        }

        .service-card{
          transition:all .45s cubic-bezier(.2,.9,.3,1);
        }

        .service-card:hover{
          transform:translateY(-8px);
          border-color:rgba(192,139,106,.35);
          box-shadow:0 25px 70px rgba(0,0,0,.35);
        }

        .service-icon{
          transition:transform .45s ease;
        }

        .service-card:hover .service-icon{
          transform:scale(1.08);
        }

        @media(prefers-reduced-motion:reduce){
          .heroFade{ animation:none!important; }
          .service-card,
          .service-icon{ transition:none!important; }
        }
      `}</style>

      {/* ROSE-GOLD GLOWS */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full opacity-[0.14] blur-[170px] pointer-events-none"
        style={{ background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)' }}
      />

      <div
        className="absolute -bottom-52 -right-44 w-[500px] h-[500px] rounded-full opacity-[0.09] blur-[170px] pointer-events-none"
        style={{ background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)' }}
      />

      {/* GRID TEXTURE */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#C08B6A 1px, transparent 1px),linear-gradient(90deg,#C08B6A 1px, transparent 1px)',
          backgroundSize: '70px 70px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="relative text-center max-w-4xl mx-auto heroFade">
          {/* SHADE TRAIL — signature motif */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2">
            <ShadeTrail size={420} />
          </div>

          {/* SMALL LABEL */}
          <span className="inline-flex items-center gap-3 text-[#C08B6A] uppercase tracking-[0.28em] text-[11px] font-medium mb-6">
            <span className="w-10 h-[1px] bg-[#C08B6A]" />
            Our Expertise
            <span className="w-10 h-[1px] bg-[#C08B6A]" />
          </span>

          {/* HEADING */}
          <h2 className="bnmi-font-display text-[#F7EFE6] text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Explore Our
            <br />
            <span className="text-[#C08B6A]">Professional Services</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 text-[#D9C7BE] text-lg leading-9 max-w-3xl mx-auto">
            Discover a buildable range of professional services — skincare-adjacent by design:
            gentle, precise, and shade-matched outcomes.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-16">
          {services.map((item, index) => (
            <motion.div
              key={item.$id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="service-card group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-4 cursor-pointer flex flex-col items-center justify-center text-center"
            >
              {/* ROSE-GOLD GLOW */}
              <div
                className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[90px] opacity-0 group-hover:opacity-20 transition-all duration-500"
                style={{ background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)' }}
              />

              {/* ICON */}
              <div className="service-icon w-16 h-16 rounded-xl bg-[#C08B6A]/10 border border-[#C08B6A]/20 flex items-center justify-center mb-3">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-10 h-10 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-[#C08B6A]/20" />
                )}
              </div>

              {/* TITLE */}
              <h3 className="bnmi-font-display text-sm md:text-base font-bold text-[#F7EFE6] group-hover:text-[#C08B6A] transition-colors duration-300 line-clamp-2">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

