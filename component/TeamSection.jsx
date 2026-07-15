"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { databases, storage } from "@/lib/appwrite";
import { Query } from "appwrite";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DATABASE_ID =
  process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;

const COLLECTION_ID = "team";

const BUCKET_ID =
  process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID;

// Signature motif: shade trail (real swatch tones from the design system)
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
];

function ShadeTrail({ size = 220 }) {
  const radius = size / 2 - 10;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        width: size,
        height: size,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: 0.9,
      }}
    >
      {SHADE_SWATCHES.map((color, i) => {
        const angle = (360 / SHADE_SWATCHES.length) * i;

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
                border: "2px solid rgba(247,239,230,0.18)",
                boxShadow: "0 4px 12px rgba(0,0,0,.35)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

function ShadeStrip() {
  return (
    <div className="flex items-center justify-center gap-[2px]">
      {SHADE_SWATCHES.slice(0, 6).map((c) => (
        <span
          key={c}
          className="inline-block rounded-full"
          style={{
            width: 10,
            height: 10,
            background: c,
            border: "1px solid rgba(247,239,230,0.18)",
            boxShadow: "0 6px 16px rgba(0,0,0,.25)",
          }}
        />
      ))}
    </div>
  );
}

export default function TeamSlider() {
  const [team, setTeam] = useState([]);

  const CARD_WIDTH = 352; // 320px card + 32px gap
  const AUTO_SLIDE_INTERVAL = 3500;

  /* ===========================
     INFINITE LOOP STATE
  =========================== */
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const hasDraggedRef = useRef(false);

  // Triple the array so we always have a buffer on both sides for a seamless loop
  const loopTeam = team.length ? [...team, ...team, ...team] : [];

  // Once team data loads, start in the middle copy
  // (defer setters to avoid react-hooks/set-state-in-effect lint violation)
  useEffect(() => {
    if (!team.length) return;

    const raf = requestAnimationFrame(() => {
      setInstant(true);
      setIndex(team.length);
    });

    return () => cancelAnimationFrame(raf);
  }, [team.length]);

  /* ===========================
     NEXT / PREV (moves exactly one card)
  =========================== */

  const nextSlide = () => {
    if (!team.length) return;
    setInstant(false);
    setIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (!team.length) return;
    setInstant(false);
    setIndex((prev) => prev - 1);
  };

  /* ===========================
     SEAMLESS LOOP RESET
     (jumps back into the middle copy with no visible flicker)
  =========================== */

  const handleAnimationComplete = () => {
    if (!team.length) return;

    if (index >= team.length * 2) {
      setInstant(true);
      setIndex(index - team.length);
    } else if (index < team.length) {
      setInstant(true);
      setIndex(index + team.length);
    }
  };

  // Turn the "instant" (no-transition) flag off right after it's applied
  useEffect(() => {
    if (instant) {
      const raf = requestAnimationFrame(() => setInstant(false));
      return () => cancelAnimationFrame(raf);
    }
  }, [instant]);

  /* ===========================
     AUTO SLIDE (pauses on drag / hover)
  =========================== */

  useEffect(() => {
    if (!team.length || isDragging || isHovered) return;

    const id = setInterval(() => {
      setInstant(false);
      setIndex((prev) => prev + 1);
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(id);
  }, [team.length, isDragging, isHovered]);

  /* ================= FETCH TEAM ================= */

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res =
          await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [Query.orderAsc("order")]
          );

        setTeam(res.documents || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTeam();
  }, []);

  /* ================= IMAGE URL ================= */

  const getImageUrl = (image) => {
    if (!image) return "/placeholder.png";

    try {
      if (
        typeof image === "string" &&
        image.startsWith("http")
      ) {
        return image;
      }

      if (typeof image === "string") {
        return storage.getFileView(
          BUCKET_ID,
          image
        ).href;
      }

      if (typeof image === "object") {
        const id =
          image.$id ||
          image.fileId ||
          image.id;

        if (id) {
          return storage.getFileView(
            BUCKET_ID,
            id
          ).href;
        }
      }

      return "/placeholder.png";
    } catch {
      return "/placeholder.png";
    }
  };

  /* ================= LOADING ================= */

  if (!team.length) {
    return (
      <section className="py-16 text-center text-[#FBF9F4] bg-[#0A1229]">
        Loading team...
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#1B1113] py-20 text-[#F7EFE6]">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display{
          font-family:'Fraunces',Georgia,serif;
          font-optical-sizing:auto;
        }

        .bnmi-font-body{
          font-family:'Manrope',system-ui,sans-serif;
        }

        .glass-card{
          backdrop-filter:blur(18px);
          background:rgba(247,239,230,.05);
          border:1px solid rgba(247,239,230,.08);
        }

        @keyframes heroFade{
          from{ opacity:0; transform:translateY(30px); }
          to{ opacity:1; transform:translateY(0); }
        }

        .heroFade{
          animation:heroFade .8s cubic-bezier(.2,.9,.3,1) both;
        }

        @media(prefers-reduced-motion:reduce){
          .heroFade{ animation:none!important; }
        }

        .team-slider-rail{
          touch-action: pan-y;
        }

        .team-slider-cursor{
          cursor: grab;
        }
        .team-slider-cursor:active{
          cursor: grabbing;
        }

        .team-arrow{
          background: rgba(247,239,230,0.04);
          border: 1px solid rgba(247,239,230,0.12);
          backdrop-filter: blur(18px);
        }

        .team-arrow:focus-visible{
          outline: none;
          box-shadow: 0 0 0 2px rgba(192,139,106,.35), 0 0 0 4px rgba(247,239,230,.08);
          border-color: rgba(192,139,106,.55);
        }
      `}</style>



      {/* BACKGROUND */}

      {/* ROSE-GOLD corner glows */}
      <div
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-[170px] opacity-[0.14] pointer-events-none"
        style={{ background: "radial-gradient(circle,#C08B6A 0%,transparent 70%)" }}
      />

      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[180px] opacity-[0.09] pointer-events-none"
        style={{ background: "radial-gradient(circle,#C08B6A 0%,transparent 70%)" }}
      />

      {/* Soft vignette glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,139,106,0.08),transparent_65%)]" />

      {/* GRID texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C9A24B 1px, transparent 1px),linear-gradient(90deg,#C9A24B 1px, transparent 1px)",
          backgroundSize: "70px 70px"
        }}
      />

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto px-4">

        {/* HEADING */}

        <div className="text-center mb-14 relative z-10 heroFade">

          <span className="inline-flex items-center gap-3 text-[#C9A24B] uppercase tracking-[0.28em] text-[11px] font-medium mb-6">
            <span className="w-10 h-[1px] bg-[#C9A24B]" />
            Our Team
            <span className="w-10 h-[1px] bg-[#C9A24B]" />
          </span>

          <h2 className="bnmi-font-display text-4xl md:text-5xl font-bold text-[#FBF9F4]">
            Meet Our{" "}
            <span className="text-[#C9A24B]">
              Professional Team
            </span>
          </h2>

          <p className="bnmi-font-body text-[#D5D8E3] mt-4 max-w-2xl mx-auto">
            Meet the creative minds and skilled professionals
            powering our vision forward.
          </p>
        </div>

        {/* LEFT FADE */}

        <div className="absolute left-0 top-0 z-20 h-full w-32 bg-gradient-to-r from-[#0A1229] to-transparent pointer-events-none" />

        {/* RIGHT FADE */}

        <div className="absolute right-0 top-0 z-20 h-full w-32 bg-gradient-to-l from-[#0A1229] to-transparent pointer-events-none" />

        {/* ================= SLIDER ================= */}
        <div
          className="
            relative z-10 overflow-hidden group mx-auto
            max-w-[320px]
            sm:max-w-[672px]
            lg:max-w-[1024px]
            xl:max-w-[1376px]
          "
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >

          <button
            onClick={nextSlide === prevSlide ? undefined : prevSlide}
            aria-label="Previous team member"
            className="
              team-arrow
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              z-30
              w-12
              h-12
              rounded-full
              flex
              items-center
              justify-center
              text-[#FBF9F4]
              shadow-xl
              transition-all
              duration-300
              hover:bg-[#C9A24B]
              hover:text-[#0A1229]
              hover:scale-110
              opacity-0
              group-hover:opacity-100
            "
          >
            <ChevronLeft size={24} />
          </button>

          <motion.div
            className="flex gap-8 team-slider-rail team-slider-cursor"
            animate={{
              x: -(index * CARD_WIDTH),
            }}
            transition={{
              duration: instant ? 0 : 0.45,
              ease: "easeInOut",
            }}
            onAnimationComplete={handleAnimationComplete}
            drag="x"
            dragMomentum={false}
            dragElastic={0.08}
            onDragStart={() => {
              setIsDragging(true);
              hasDraggedRef.current = false;
            }}
            onDrag={(event, info) => {
              if (Math.abs(info.offset.x) > 5) {
                hasDraggedRef.current = true;
              }
            }}
            onDragEnd={(event, info) => {
              setIsDragging(false);

              const offset = info.offset.x;
              const threshold = CARD_WIDTH / 3;

              setInstant(false);

              if (offset < -threshold) {
                setIndex((prev) => prev + 1);
              } else if (offset > threshold) {
                setIndex((prev) => prev - 1);
              }

              setTimeout(() => {
                hasDraggedRef.current = false;
              }, 50);
            }}
            onClickCapture={(e) => {
              if (hasDraggedRef.current) {
                e.stopPropagation();
                e.preventDefault();
              }
            }}
          >

            {loopTeam.map((member, i) => (

              <motion.div
                key={`${member.$id || i}-${i}`}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 16,
                }}
                className="
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/10
                  bg-white/5
                  shadow-[0_10px_60px_rgba(201,162,75,0.08)]
                  w-[320px]
                  flex-shrink-0
                  hover:border-[#C9A24B]/30
                  transition-all
                  duration-300
                "
              >

                {/* GLOW */}

                <div className="absolute inset-0 opacity-0 transition duration-700 hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#C9A24B]/20 via-[#C9A24B]/10 to-[#C9A24B]/20 blur-3xl" />
                </div>

                {/* IMAGE */}

                <div className="relative overflow-hidden p-3">

                  <img
                    src={getImageUrl(
                      member.imageUrl
                    )}
                    alt={member.name}
                    draggable={false}
                    className="
                      w-full
                      h-[260px]
                      md:h-[320px]
                      object-cover
                      object-top
                      rounded-[26px]
                      transition-transform
                      duration-500
                      hover:scale-105
                    "
                  />

                  <div className="absolute inset-0 rounded-[26px] bg-[#C9A24B]/0 hover:bg-[#C9A24B]/10 transition duration-500" />
                </div>

                {/* CONTENT */}

                <div className="p-5 text-center relative z-10">

                  <h4 className="bnmi-font-display font-bold text-xl text-[#FBF9F4]">
                    {member.name}
                  </h4>

                  <p className="bnmi-font-body text-[#C9A24B] text-sm mt-2">
                    {member.role}
                  </p>

                  <p className="bnmi-font-body text-[#D5D8E3] text-xs mt-3 leading-relaxed">
                    {member.experience}
                  </p>

                </div>
              </motion.div>
            ))}

          </motion.div>

          <button
            onClick={nextSlide}
            aria-label="Next team member"
            className="
              team-arrow
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              z-30
              w-12
              h-12
              rounded-full
              flex
              items-center
              justify-center
              text-[#FBF9F4]
              shadow-xl
              transition-all
              duration-300
              hover:bg-[#C9A24B]
              hover:text-[#0A1229]
              hover:scale-110
              opacity-0
              group-hover:opacity-100
            "
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}