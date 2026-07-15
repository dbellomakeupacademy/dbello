'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { databases } from '@/lib/appwrite'
import { Query } from 'appwrite'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import TestimonialCard from '../component/TestimonialCard'

const DATABASE_ID =
  process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID

const COLLECTION_ID = 'testimonials'

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] =
    useState([])

  const [isPaused, setIsPaused] =
    useState(false)

  /* ================= FETCH ================= */

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        if (!databases || !DATABASE_ID)
          return

        const res =
          await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [Query.orderAsc('order')]
          )

        setTestimonials(
          res?.documents || []
        )
      } catch (err) {
        console.error(
          'Testimonials load failed:',
          err
        )

        setTestimonials([])
      }
    }

    fetchTestimonials()
  }, [])

  /* ================= EMPTY ================= */

  if (
    !Array.isArray(testimonials) ||
    testimonials.length === 0
  ) {
    return null
  }

  return (
    <section
      className="
        bnmi-font-body
        py-28
bg-[#1B1113]
        relative
        overflow-hidden
      "
    >

      <style>{`
        :root{
          --bg-deep:#1B1113;
          --bg-elev:rgba(247,239,230,0.05);
          --bg-elev-border:rgba(247,239,230,0.08);
          --accent:#C08B6A;
          --accent-hover:#D7A98A;
          --text-primary:#F7EFE6;
          --text-secondary:#D9C7BE;
          --text-teriary:#B79E92;
        }

        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display{
          font-family:'Fraunces',Georgia,serif;
          font-optical-sizing:auto;
        }

        .bnmi-font-body{
          font-family:'Manrope',system-ui,sans-serif;
        }

        @keyframes bnmi-drift-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-3%, 3%); }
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

        .hero-btn{
          transition:all .35s ease;
        }

        .hero-btn:hover{
          transform:translateY(-3px);
          box-shadow:0 15px 45px rgba(192,139,106,.35);
        }

        .search-box{
          transition:.35s ease;
        }

        .search-box:focus-within{
          border-color:#C08B6A;
          box-shadow:0 0 0 1px rgba(192,139,106,.35);
        }

        @media (prefers-reduced-motion:reduce){
          .heroFade{ animation:none!important; }
        }

        .bnmi-arrow-btn {
          transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }

        .bnmi-arrow-btn:hover {
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 0 0 1px rgba(192,139,106,0.25), 0 18px 55px rgba(192,139,106,0.18);
        }

        .bnmi-arrow-btn:focus-visible{
          outline: none;
          box-shadow: 0 0 0 2px rgba(192,139,106,0.35), 0 0 0 6px rgba(192,139,106,0.12);
        }
      `}</style>


      {/* SOFT ROSE-GOLD RADIAL GLOWS */}
      <div
        className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-[170px] opacity-[0.14] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(192,139,106,1) 0%, transparent 70%)',
          animation: 'bnmi-drift-slow 18s ease-in-out infinite',
        }}
      />

      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[180px] opacity-[0.09] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(192,139,106,1) 0%, transparent 70%)',
        }}
      />

      {/* FAINT ACCENT GRID TEXTURE */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(192,139,106,1) 1px, transparent 1px), linear-gradient(90deg, rgba(192,139,106,1) 1px, transparent 1px)',
          backgroundSize: '70px 70px',
        }}
      />


      {/* HEADING */}

      <div className="relative z-10 text-center mb-16 px-6 heroFade">
        {/* SHADE TRAIL — signature motif */}

        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{ width: 420, height: 420 }}
        >
          {[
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
          ].map((color, i, arr) => {
            const angle = (360 / arr.length) * i
            const radius = 200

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
                    left: -7,
                    width: 14,
                    height: 14,
                    background: color,
                    border: '2px solid rgba(247,239,230,0.18)',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                />
              </div>
            )
          })}
        </div>


        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[var(--accent)] font-medium mb-5">
          <Quote size={14} />
          Testimonials
        </span>

        <h2 className="bnmi-font-display text-4xl md:text-6xl font-bold text-[var(--text-primary)] leading-tight">
          What Our <span className="text-[var(--accent)]">Students</span> <br />
          Have to Say
        </h2>

      </div>

      {/* LEFT BUTTON */}

      <button
        aria-label="Previous"
        className="
          bnmi-arrow-btn
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          z-30
          w-12
          h-12
          rounded-full
          bg-[#1B1113]
          border
          border-[rgba(247,239,230,0.08)]
          shadow-xl
          text-[var(--accent)]
          flex
          items-center
          justify-center
          hover:bg-[var(--accent-hover)]
          hover:text-[#1B1113]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[rgba(192,139,106,0.55)]
          focus-visible:ring-offset-0
        "
      >
        <ChevronLeft size={22} />
      </button>

      {/* RIGHT BUTTON */}

      <button
        aria-label="Next"
        className="
          bnmi-arrow-btn
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          z-30
          w-12
          h-12
          rounded-full
          bg-[#1B1113]
          border
          border-[rgba(247,239,230,0.08)]
          shadow-xl
          text-[var(--accent)]
          flex
          items-center
          justify-center
          hover:bg-[var(--accent-hover)]
          hover:text-[#1B1113]
        "
      >
        <ChevronRight size={22} />
      </button>

      {/* SLIDER */}

      <div
        className="relative z-10 overflow-hidden px-10"
        onMouseEnter={() =>
          setIsPaused(true)
        }
        onMouseLeave={() =>
          setIsPaused(false)
        }
      >

        {/* LEFT FADE */}

        <div className="absolute left-0 top-0 z-20 h-full w-24 bg-gradient-to-r from-[#1B1113] to-transparent pointer-events-none" />

        {/* RIGHT FADE */}

        <div className="absolute right-0 top-0 z-20 h-full w-24 bg-gradient-to-l from-[#1B1113] to-transparent pointer-events-none" />

        {/* CONTINUOUS AUTO SLIDER */}

        <motion.div
          animate={{
            x: isPaused
              ? undefined
              : ['0%', '-50%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: 'linear',
          }}
          className="
            flex
            min-w-max
            gap-6
            py-4
          "
        >

          {[...testimonials, ...testimonials].map(
            (t, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 16,
                }}
                className="flex-shrink-0"
              >

                <TestimonialCard
                  name={t.name}
                  role={t.role}
                  image={t.imageUrl}
                  text={t.text}
                />

              </motion.div>
            )
          )}

        </motion.div>
      </div>
    </section>
  )
}