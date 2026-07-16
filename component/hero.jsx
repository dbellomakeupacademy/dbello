"use client";

import { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { Query } from "appwrite";
import { Search, MoveRight, Droplet } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function TypingText({ text, speed = 60 }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!text) {
      setDisplay("");
      return;
    }

    let i = 0;
    setDisplay("");

    const id = setInterval(() => {
      i += 1;
      setDisplay(text.slice(0, i));

      if (i >= text.length) clearInterval(id);
    }, speed);

    return () => clearInterval(id);
  }, [text, speed]);

  return <>{display}</>;
}

function WordTypingText({
  text = "",
  wordDelay = 450,
  charSpeed = 45,
  className = "",
  loop = true,
  endPause = 800,
}) {
  const words = (text || "").split(" ").filter(Boolean);
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!words.length) {
      setDisplay("");
      return;
    }

    let cancelled = false;

    const run = async () => {
      while (!cancelled) {
        setDisplay("");

        for (let w = 0; w < words.length; w++) {
          if (cancelled) return;

          const currentWord = words[w];

          for (let c = 0; c < currentWord.length; c++) {
            if (cancelled) return;

            setDisplay(
              `${words.slice(0, w).join(" ")}${w > 0 ? " " : ""}${currentWord.slice(
                0,
                c + 1
              )}`
            );

            // eslint-disable-next-line no-await-in-loop
            await new Promise((r) => setTimeout(r, charSpeed));
          }

          // eslint-disable-next-line no-await-in-loop
          await new Promise((r) => setTimeout(r, wordDelay));

          setDisplay(`${words.slice(0, w + 1).join(" ")}`);
        }

        if (!loop) break;

        // eslint-disable-next-line no-await-in-loop
        await new Promise((r) => setTimeout(r, endPause));
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [text, wordDelay, charSpeed, loop, endPause]);

  return <span className={className}>{display}</span>;
}

const DB = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION = "website";

// The shade trail: a ring of actual swatch tones standing in for the
// brand's foundation range. This replaces decorative rings with something
// that encodes real product information (a shade spectrum).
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

function ShadeTrail({ size = 520 }) {
  const radius = size / 2 - 12;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        width: size,
        height: size,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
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
                left: -9,
                width: 18,
                height: 18,
                background: color,
                border: "2px solid rgba(247,239,230,0.18)",
                boxShadow: "0 4px 12px rgba(0,0,0,.4)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default function MakeupHeroSection() {
  const [slides, setSlides] = useState([]);
  const [settings, setSettings] = useState(null);

  const [current, setCurrent] = useState(0);

  /* ================= FETCH CMS ================= */

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await databases.listDocuments(DB, COLLECTION, [
          Query.orderAsc("$createdAt"),
        ]);

        /* HERO IMAGES */
        const heroImages = res.documents.filter((d) => d.type === "hero");

        /* SETTINGS */
        const heroSettings = res.documents.find(
          (d) => d.type === "hero_settings"
        );

        setSlides(heroImages);
        setSettings(heroSettings);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  /* ================= AUTO SLIDER ================= */

  useEffect(() => {
    if (settings?.heroType !== "slider" || slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [slides, settings]);

  const activeSlide = slides[current];

  return (
    <section className="bnmi-font-body relative min-h-screen bg-[#1B1113] overflow-hidden flex items-center">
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
          from{
            opacity:0;
            transform:translateY(30px);
          }
          to{
            opacity:1;
            transform:translateY(0);
          }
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

        @media(prefers-reduced-motion:reduce){
          .heroFade{
            animation:none!important;
          }
        }
      `}</style>

      {/* ================= ROSE-GOLD GLOW ================= */}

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

      {/* ================= GRID TEXTURE ================= */}

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C08B6A 1px, transparent 1px), linear-gradient(90deg,#C08B6A 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* ================= BACKGROUND IMAGE ================= */}

      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          {activeSlide?.image && (
            <motion.img
              key={activeSlide.image}
              src={activeSlide.image}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </AnimatePresence>

        {/* PREMIUM DARK OVERLAY */}

        <div className="absolute inset-0 bg-[#1B1113]/82" />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg,#1B1113 8%,rgba(27,17,19,.88) 40%,rgba(27,17,19,.55) 100%)",
          }}
        />
      </div>

      {/* ================= MAIN CONTAINER ================= */}

      <div
        className="
        relative
        z-20
        max-w-7xl
        mx-auto
        w-full
        px-8
        lg:px-10
        py-32
        grid
        lg:grid-cols-2
        gap-20
        items-center
      "
      >
        {/* ================= LEFT CONTENT START ================= */}

        <div className="heroFade">
          {/* SMALL LABEL */}

          <span className="inline-flex items-center gap-3 mb-8">
            <span className="w-10 h-[1px] bg-[#C08B6A]" />

            <span className="uppercase tracking-[0.28em] text-[11px] font-medium text-[#C08B6A]">
              Skin-Perfecting Color
            </span>
          </span>

          {/* HEADING */}

          <h1 className="bnmi-font-display text-[#F7EFE6] text-5xl md:text-6xl xl:text-7xl font-semibold leading-[1.1] max-w-3xl pt-3">
            <span className="text-[#C08B6A]">
              {activeSlide?.blueText || "D BELLO"}
            </span>

            <br />

            <span
              style={{ display: "inline-block", transform: "translateY(14px)" }}
            >
              <WordTypingText
                text={activeSlide?.title || "MAKEUP STUDIOS & ACADEMY"}
                wordDelay={400}
                charSpeed={10}
              />
            </span>
          </h1>

          {/* DESCRIPTION */}
           <p className="mt-8 text-[#e19507] text-2xl leading-9 max-w-2xl">
            {activeSlide?.description ||
              "MAKEUP || HAIR || SKIN."}
          </p>

          <p className="mt-8 text-[#D9C7BE] text-lg leading-9 max-w-2xl">
            {activeSlide?.description ||
              "D Bello Makeup Studios & Academy is a one-stop destination for all your beauty needs. From professional-grade products to expert guidance, we have everything you need to look and feel your best."}
          </p>

          {/* HIGHLIGHT BOX */}

          <div className="mt-10 glass-card rounded-xl p-6 max-w-xl border border-[#C08B6A]/20">
            <div className="flex flex-wrap gap-8">
              <div>
                <h3 className="bnmi-font-display text-3xl font-semibold text-[#C08B6A]">
                  500+
                </h3>

                <p className="text-[#D9C7BE] text-sm mt-2">Curated Shades</p>
              </div>

              <div className="w-px bg-white/10 hidden md:block" />

              <div>
                <h3 className="bnmi-font-display text-3xl font-semibold text-[#C08B6A]">
                  12
                </h3>

                <p className="text-[#D9C7BE] text-sm mt-2">Finish Textures</p>
              </div>

              <div className="w-px bg-white/10 hidden md:block" />

              <div>
                <h3 className="bnmi-font-display text-3xl font-semibold text-[#C08B6A]">
                  0%
                </h3>

                <p className="text-[#D9C7BE] text-sm mt-2">Animal Tested</p>
              </div>
            </div>
          </div>

          {/* SHADE FINDER START */}

          <div
            className="
              mt-12
              max-w-2xl
              glass-card
              rounded-2xl
              overflow-hidden
              border
              border-white/10
              search-box
            "
          >
            <div className="flex flex-col sm:flex-row items-stretch">
              {/* INPUT */}

              <div className="flex-1 flex items-center px-6">
                <Search size={20} className="text-[#C08B6A] mr-4 shrink-0" />

                <input
                  type="text"
                  placeholder="Search by shade, finish, or SPF..."
                  className="
                    w-full
                    bg-transparent
                    py-6
                    outline-none
                    text-[#F7EFE6]
                    placeholder:text-[#B79E92]
                  "
                />
              </div>

              {/* BUTTON */}

              <button
                className="
                  hero-btn
                  flex
                  items-center
                  justify-center
                  gap-3
                  px-10
                  py-6
                  bg-[#C08B6A]
                  hover:bg-[#D7A98A]
                  text-[#1B1113]
                  font-semibold
                  transition-all
                  duration-300
                "
              >
                Match My Shade
                <MoveRight size={20} />
              </button>
            </div>
          </div>

          {/* BOTTOM FEATURES */}

          <div className="mt-10 flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#C08B6A]" />

              <span className="text-[#D9C7BE] text-sm">
                Dermatologist Tested
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#C08B6A]" />

              <span className="text-[#D9C7BE] text-sm">
                Buildable, Second-Skin Finish
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#C08B6A]" />

              <span className="text-[#D9C7BE] text-sm">
                Cruelty-Free & Vegan
              </span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SECTION START ================= */}
        <div className="relative heroFade flex justify-center lg:justify-end">
          {/* SHADE TRAIL — signature element */}

          <ShadeTrail size={520} />

          {/* SECOND RING */}

          <div
            className="
              absolute
              w-[430px]
              h-[430px]
              rounded-full
              border
              border-white/5
              top-1/2
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              pointer-events-none
            "
          />

          {/* ROSE-GOLD GLOW */}

          <div
            className="
              absolute
              w-[420px]
              h-[420px]
              rounded-full
              blur-[120px]
              opacity-20
              pointer-events-none
            "
            style={{
              background: "radial-gradient(circle,#C08B6A 0%,transparent 70%)",
            }}
          />

          {/* IMAGE CARD */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              relative
              z-20
              rounded-[32px]
              overflow-hidden
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              shadow-[0_35px_90px_rgba(0,0,0,.45)]
            "
          >
            {activeSlide?.studentImage && (
              <motion.img
                key={activeSlide.studentImage}
                src={activeSlide.studentImage}
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8 }}
                className="
                  w-full
                  max-w-[560px]
                  object-contain
                "
              />
            )}
          </motion.div>

          {/* FLOATING CARD */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="
              absolute
              bottom-8
              -left-8
              z-30
              glass-card
              rounded-2xl
              px-6
              py-5
              border
              border-[#C08B6A]/20
              shadow-2xl
            "
          >
            <div className="flex items-center gap-5">
              <div
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-[#C08B6A]/10
                  border
                  border-[#C08B6A]/25
                  flex
                  items-center
                  justify-center
                "
              >
                <Droplet size={28} className="text-[#C08B6A]" />
              </div>

              <div>
                <h3 className="bnmi-font-display text-4xl font-semibold text-[#F7EFE6]">
                  50K+
                </h3>

                <p className="text-[#D9C7BE] text-sm mt-1">Shade Matches Made</p>
              </div>
            </div>
          </motion.div>

          {/* TOP RIGHT BADGE */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="
              absolute
              top-10
              right-0
              z-30
              glass-card
              rounded-xl
              px-5
              py-4
              border
              border-white/10
            "
          >
            <p className="text-[#C08B6A] text-xs uppercase tracking-[0.25em]">
              Featured In
            </p>

            <h4 className="mt-2 text-[#F7EFE6] text-xl font-semibold">
              40+ Beauty Editors
            </h4>
          </motion.div>
        </div>

        {/* ================= SLIDER DOTS ================= */}

        {settings?.heroType === "slider" && slides.length > 1 && (
          <div
            className="
              absolute
              bottom-10
              left-1/2
              -translate-x-1/2
              z-30
              flex
              items-center
              gap-4
            "
          >
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`
                  relative
                  transition-all
                  duration-500
                  rounded-full
                  overflow-hidden
                  ${
                    current === index
                      ? "w-12 h-3 bg-[#C08B6A]"
                      : "w-3 h-3 bg-white/25 hover:bg-white/50"
                  }
                `}
              >
                {current === index && (
                  <motion.div
                    layoutId="heroIndicator"
                    className="absolute inset-0 rounded-full bg-[#C08B6A]"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}