"use client";

import { useState, useEffect, useRef } from "react";
import { databases } from "@/lib/appwrite";
import { Query } from "appwrite";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const DATABASE_ID =
  process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;

const COLLECTION_ID = "website";

// Design tokens (must match hero.jsx)
const COLORS = {
  backgroundDeep: "#1B1113",
  backgroundElevatedBorder: "rgba(247,239,230,0.08)",
  backgroundElevated: "rgba(247,239,230,0.05)",
  accentRoseGold: "#C08B6A",
  accentHover: "#D7A98A",
  textPrimary: "#F7EFE6",
  textSecondary: "#D9C7BE",
  textPlaceholder: "#B79E92",
}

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

function ShadeTrail({ size = 260 }) {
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
                left: -7,
                width: 14,
                height: 14,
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



export default function StagesSection() {
  const [data, setData] = useState(null);

  const sectionRef = useRef(null);


  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!databases || !DATABASE_ID)
          return;

        const res =
          await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [Query.limit(1)]
          );

        if (res.documents.length) {
          setData(res.documents[0]);
        }
      } catch (error) {
        console.error(
          "Stages load failed:",
          error
        );
      }
    };

    fetchData();
  }, []);

  /* ================= GSAP ================= */
  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.children,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.4,
        stagger: 0.25,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, [data]);

  if (!data) return null;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0A1229] py-20">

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

        @media(prefers-reduced-motion:reduce){
          .heroFade{ animation:none!important; }
        }
      `}</style>

        {/* BG */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage:
            "linear-gradient(#C08B6A 1px, transparent 1px), linear-gradient(90deg,#C08B6A 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }} />


      <div
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-[170px] opacity-[0.14] pointer-events-none"
        style={{
          background: "radial-gradient(circle,#C08B6A 0%,transparent 70%)",
        }}
      />

      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[180px] opacity-[0.09] pointer-events-none"
        style={{
          background: "radial-gradient(circle,#C08B6A 0%,transparent 70%)",
        }}
      />


      <div
        ref={sectionRef}
        className="
          relative
          mx-auto
          grid
          min-h-screen
          max-w-[1800px]
          grid-cols-1
          items-center
          gap-16
          px-6
          lg:grid-cols-[1.1fr_1fr]
        "
      >

        {/* ================= IMAGE SIDE ================= */}
        <div className="relative flex h-screen items-center justify-start">

          {/* GLOW */}
          <div className="absolute left-10 h-[650px] w-[650px] rounded-full bg-gradient-to-r from-[#C08B6A]/25 to-transparent blur-[140px]" />


          {/* CENTER IMAGE */}
          <motion.div
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
              absolute
              left-10
              z-30
              overflow-hidden
              rounded-[48px]
              border
              border-white/10
              bg-white/5
              shadow-[0_30px_120px_rgba(201,162,75,0.1)]
              backdrop-blur-2xl
              hover:border-[#C08B6A]/35

              transition-all
              duration-300
            "
          >
            <img
              src={data.aboutImageCenter}
              className="
                h-[620px]
                w-[400px]
                object-cover
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </motion.div>

          {/* TOP IMAGE */}
          <motion.div
            whileHover={{
              y: -10,
              rotate: 4,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
              absolute
              right-16
              top-8
              z-20
              overflow-hidden
              rounded-[38px]
              border
              border-white/10
              bg-white/5
              shadow-[0_20px_80px_rgba(201,162,75,0.08)]
              backdrop-blur-xl
              rotate-6
              hover:border-[#C9A24B]/30
              transition-all
              duration-300
            "
          >
            <img
              src={data.aboutImageTop}
              className="
                h-[290px]
                w-[200px]
                object-cover
              "
            />
          </motion.div>

          {/* BOTTOM IMAGE */}
          <motion.div
            whileHover={{
              y: -10,
              rotate: -4,
            }}
            transition={{
              duration: 0.4,
            }}
             className="
              absolute
              right-16
              top-90
              z-20
              overflow-hidden
              rounded-[38px]
              border
              border-white/10
              bg-white/5
              shadow-[0_20px_80px_rgba(201,162,75,0.08)]
              backdrop-blur-xl
              rotate-6
              hover:border-[#C9A24B]/30
              transition-all
              duration-300
            "
          >
            <img
              src={data.aboutImageBottom}
              className="
                h-[290px]
                w-[200px]
                object-cover
              "
            />
          </motion.div>

        {/* SHADE TRAIL (signature motif) */}
          <div className="relative">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2">
              <ShadeTrail size={320} />
            </div>
          </div>

        {/* FLOATING CARD */}
          <motion.div

            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
              absolute
              bottom-15
              right-0
              z-40
              rounded-[32px]
              border
              border-white/10
              bg-white/5
              px-8
              py-6
              shadow-[0_10px_60px_rgba(201,162,75,0.08)]
              backdrop-blur-2xl
              hover:border-[#C9A24B]/30
              transition-all
              duration-300
            "
          >
            <p className="text-sm font-medium text-[#D5D8E3]">
              Trusted by Students
            </p>

            <h3 className="mt-1 text-6xl font-black text-[#FBF9F4]">
              10K+
            </h3>

            <div className="mt-2 flex items-center gap-2 text-sm text-[#C9A24B]">
              <FiCheckCircle />
              Growing Every Day
            </div>
          </motion.div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="flex min-h-screen flex-col justify-center">

          {/* TAG */}
          <div
            className="
              mb-5
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-full
              border
              border-[#C9A24B]/30
              bg-[#C9A24B]/10
              px-5
              py-2
              text-sm
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#C9A24B]
            "
          >
            ABOUT US
          </div>

          {/* TITLE */}
          <h2
            className="
              bnmi-font-display
              mb-8
              max-w-4xl
              text-7xl
              font-black
              leading-[0.95]
              tracking-tight
              text-[#FBF9F4]
            "
          >
           
          </h2>

          {/* DESC */}
          <p
            className="
              bnmi-font-body
              mb-14
              max-w-5xl
              text-xl
              leading-[2]
              text-[#D5D8E3]
            "
          >
            {data.aboutDescription}
          </p>

          {/* MISSION */}
          <motion.div
            whileHover={{
              y: -5,
            }}
            className="
              group
              relative
              mb-8
              w-full
              overflow-hidden
              rounded-[40px]
              border
              border-white/10
              bg-white/5
              p-10
              shadow-[0_10px_60px_rgba(201,162,75,0.08)]
              backdrop-blur-2xl
              transition
              hover:border-[#C9A24B]/30
              duration-300
            "
          >

            <div className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A24B] text-[#0A1229] transition group-hover:rotate-45">
              <FiArrowUpRight size={22} />
            </div>

            <h3 className="bnmi-font-display mb-5 text-4xl font-black text-[#FBF9F4]">
              {data.missionTitle}
            </h3>

            <p className="bnmi-font-body max-w-6xl text-lg leading-[2] text-[#D5D8E3]">
              {data.missionContent}
            </p>
          </motion.div>

          {/* VISION */}
          <motion.div
            whileHover={{
              y: -5,
            }}
            className="
              group
              relative
              w-full
              overflow-hidden
              rounded-[40px]
              border
              border-white/10
              bg-white/5
              p-10
              shadow-[0_10px_60px_rgba(201,162,75,0.08)]
              backdrop-blur-2xl
              transition
              hover:border-[#C9A24B]/30
              duration-300
            "
          >

            <div className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A24B] text-[#0A1229] transition group-hover:rotate-45">
              <FiArrowUpRight size={22} />
            </div>

            <h3 className="bnmi-font-display mb-5 text-4xl font-black text-[#FBF9F4]">
              {data.visionTitle}
            </h3>

            <p className="bnmi-font-body max-w-6xl text-lg leading-[2] text-[#D5D8E3]">
              {data.visionContent}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}