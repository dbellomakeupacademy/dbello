'use client'

import CounterGSAP from '../component/CounterGSAP'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BookOpen,
  GraduationCap,
  Users,
  Star,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function StatsSection() {

  const sectionRef = useRef(null)

  useEffect(() => {

    gsap.fromTo(
      sectionRef.current.children,
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reset',
        },
      }
    )

  }, [])

  const stats = [
    {
      number: 7687,
      title: 'Total Institute',
      icon: <BookOpen size={28} />,
      bg: 'bg-[#C08B6A]/15',
      iconColor: 'text-[#C08B6A]',
    },
    {
      number: 1235,
      title: 'Total Course',
      icon: <GraduationCap size={28} />,
      bg: 'bg-[#C08B6A]/15',
      iconColor: 'text-[#C08B6A]',
    },
    {
      number: 151053,
      title: 'Total Student',
      icon: <Users size={28} />,
      bg: 'bg-[#C08B6A]/15',
      iconColor: 'text-[#C08B6A]',
    },
    {
      number: 19728,
      title: 'Reviews',
      icon: <Star size={28} />,
      bg: 'bg-[#C08B6A]/15',
      iconColor: 'text-[#C08B6A]',
    },
  ]


  return (
    <section
      className="
        relative
        z-20
        w-full
        bg-[#1B1113]
        px-4
        md:px-10
        py-20
      "
    >

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display {
          font-family: 'Fraunces', Georgia, serif;
          font-optical-sizing: auto;
        }

        .bnmi-font-body {
          font-family: 'Manrope', system-ui, sans-serif;
        }

        @keyframes heroFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .heroFade {
          animation: heroFade .8s cubic-bezier(.2,.9,.3,1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .heroFade { animation: none !important; }
        }

        .glass-card {
          backdrop-filter: blur(18px);
          background: rgba(247,239,230,0.05);
          border: 1px solid rgba(247,239,230,0.08);
        }
      `}</style>


      {/* SHADE TRAIL (signature motif) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden>
        <div className="relative w-[420px] h-[420px] opacity-[0.35]">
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
            const radius = 420 / 2 - 18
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
                    border: '2px solid rgba(247,239,230,0.18)',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* ROSE-GOLD ATMOSPHERE */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full opacity-[0.08] blur-[170px] pointer-events-none"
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



      <div
        ref={sectionRef}
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-7
        "
      >

        {stats.map((item, index) => (

          <div
            key={index}
            className="
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              rounded-[30px]
              px-8
              py-8
              shadow-[0_10px_40px_rgba(201,162,75,0.08)]
              hover:-translate-y-2
              hover:border-[#C9A24B]/30
              transition-all
              duration-500
              group
            "
          >

            <div className="flex items-start gap-5">

              {/* ICON */}
              <div
                className={`
                  w-16
                  h-16
                  rounded-full
                  flex
                  items-center
                  justify-center
                  ${item.bg}
                  ${item.iconColor}
                  group-hover:scale-110
                  transition-all
                  duration-300
                `}
              >
                {item.icon}
              </div>

              {/* CONTENT */}
              <div>

                <h2
                  className="
                    bnmi-font-display
                    text-5xl
                    font-black
                    text-[#FBF9F4]
                    leading-none
                  "
                >
                  <CounterGSAP end={item.number} />
                </h2>

                <p
                  className="
                    bnmi-font-body
                    mt-3
                    text-[#D5D8E3]
                    text-lg
                    font-medium
                  "
                >
                  {item.title}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}