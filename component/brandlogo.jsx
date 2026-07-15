"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Client, Databases } from "appwrite";

/* ================= APPWRITE ================= */
const client = new Client();

client
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID);

const databases = new Databases(client);

const DATABASE_ID = "6a3f68390018f40d999e";
const COLLECTION_ID = "brand_logos";
const BUCKET_ID = process.env.NEXT_PUBLIC_APPWRITE_BUCKET_ID;

/* Shade-trail swatch tones — reused across the site as the brand's signature motif */
const SHADE_TRAIL = [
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

export default function PremiumBrandSlider() {

  const [brands, setBrands] = useState([]);

  /* ================= FETCH ================= */

  useEffect(() => {

    const fetchBrands = async () => {

      try {

        const res =
          await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID
          );

        const filtered =
          res.documents.map((doc) => ({

            id: doc.$id,

            title:
              doc.title || "Brand",

            image:
              doc.image?.includes("http")
                ? doc.image
                : `https://cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${doc.image}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`,

          }));

        setBrands(filtered);

      } catch (err) {

        console.log(err);

      }
    };

    fetchBrands();

  }, []);

  return (
    <section
      className="
        relative
        overflow-hidden
        py-28
        bg-[#1B1113]
      "
    >

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display {
          font-family: 'Fraunces', Georgia, serif;
          font-optical-sizing: auto;
        }

        .bnmi-font-body {
          font-family: 'Manrope', system-ui, sans-serif;
        }

        .bnmi-glass-card {
          background: rgba(247, 239, 230, 0.05);
          border: 1px solid rgba(247, 239, 230, 0.08);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        @media (prefers-reduced-motion: reduce) {
          .bnmi-marquee {
            animation: none !important;
          }
        }
      `}</style>

      {/* SOFT BG GLOW */}

      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[700px]
          h-[700px]
          opacity-[0.12]
          blur-[160px]
          rounded-full
          pointer-events-none
        "
        style={{
          background: "radial-gradient(circle,#C08B6A 0%,transparent 70%)"
        }}
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          opacity-[0.10]
          blur-[140px]
          rounded-full
          pointer-events-none
        "
        style={{
          background: "radial-gradient(circle,#D7A98A 0%,transparent 70%)"
        }}
      />

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C08B6A 1px, transparent 1px),linear-gradient(90deg,#C08B6A 1px, transparent 1px)",
          backgroundSize: "70px 70px"
        }}
      />

      {/* ================= TOP MARQUEE ================= */}

      <div
        className="
          bnmi-glass-card
          relative
          mb-16
          overflow-hidden
          border-y
          py-5
        "
      >

        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="
            flex
            min-w-max
            items-center
            gap-16
          "
        >

          {[...Array(10)].map((_, i) => (

            <div
              key={i}
              className="
                flex
                items-center
                gap-6
              "
            >

              {/* SHADE-TRAIL MOTIF — swaps the generic star divider */}
              <span
                className="
                  w-2.5
                  h-2.5
                  rounded-full
                  shrink-0
                  ring-1
                  ring-[#F7EFE6]/10
                "
                style={{
                  backgroundColor:
                    SHADE_TRAIL[i % SHADE_TRAIL.length],
                }}
              />

              <h2
                className="
                  bnmi-font-body
                  whitespace-nowrap
                  text-2xl
                  font-semibold
                  tracking-wide
                  text-[#F7EFE6]
                "
              >
                DBELLOMAKEUP.IN{" "}

                <span
                  className="
                    text-[#C08B6A]
                  "
                >
                  DBELLOMAKEUP & SALON ACADEMY
                </span>{" "}

              </h2>

            </div>

          ))}

        </motion.div>

      </div>

      {/* ================= MAIN CONTAINER ================= */}

      <div
        className="
          bnmi-glass-card
          relative
          mx-auto
          w-[96%]
          overflow-hidden
          rounded-[48px]
          py-24
          shadow-[0_20px_80px_rgba(192,139,106,0.10)]
          hover:border-[#C08B6A]/30
          transition-all
          duration-300
        "
      >

        {/* LEFT FADE */}

        <div
          className="
            absolute
            left-0
            top-0
            z-20
            h-full
            w-52
            bg-gradient-to-r
            from-[#1B1113]
            via-[#1B1113]/90
            to-transparent
          "
        />

        {/* RIGHT FADE */}

        <div
          className="
            absolute
            right-0
            top-0
            z-20
            h-full
            w-52
            bg-gradient-to-l
            from-[#1B1113]
            via-[#1B1113]/90
            to-transparent
          "
        />

        {/* ================= HEADING ================= */}

        <div
          className="
            absolute
            left-1/2
            top-8
            z-30
            -translate-x-1/2
          "
        >

          <div
            className="
              flex
              items-center
              gap-6
            "
          >

            <div
              className="
                h-[2px]
                w-20
                bg-gradient-to-r
                from-transparent
                to-[#C08B6A]
              "
            />

            <h2
              className="
                bnmi-font-display
                whitespace-nowrap
                text-sm
                font-bold
                tracking-[0.5em]
                text-[#C08B6A]
              "
            >
              BRANDS WE WORK WITH
            </h2>

            <div
              className="
                h-[2px]
                w-20
                bg-gradient-to-l
                from-transparent
                to-[#C08B6A]
              "
            />

          </div>

        </div>

        {/* ================= SLIDER ================= */}

        <div className="group flex overflow-hidden">

          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{
              repeat: Infinity,
              duration: 30,
              ease: "linear",
            }}
            className="
              flex
              min-w-max
              items-center
              gap-16
              pr-16
            "
          >

            {[...brands, ...brands].map(
              (brand, index) => (

                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 16,
                  }}
                  className="
                    bnmi-glass-card
                    group/card
                    relative
                    flex
                    h-40
                    w-72
                    items-center
                    justify-center
                    rounded-[34px]
                    overflow-hidden
                    shadow-[0_10px_40px_rgba(192,139,106,0.10)]
                    hover:border-[#C08B6A]/30
                    transition-all
                    duration-300
                  "
                >

                  {/* SOFT GLOW */}

                  <div
                    className="
                      absolute
                      inset-0
                      opacity-0
                      transition
                      duration-700
                      group-hover/card:opacity-100
                    "
                  >
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-r
                        from-[#C08B6A]/20
                        via-[#C08B6A]/10
                        to-[#C08B6A]/20
                        blur-3xl
                      "
                    />
                  </div>

                  {/* INNER */}

                  <div
                    className="
                      absolute
                      inset-[1px]
                      rounded-[32px]
                      bg-[#F7EFE6]/5
                    "
                  />

                  {/* LOGO */}

                  <motion.img
                    src={brand.image}
                    alt={brand.title}
                    draggable={false}
                    whileHover={{
                      scale: 1.12,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                    className="
                      relative
                      z-10
                      max-h-[90px]
                      max-w-[180px]
                      object-contain
                      opacity-100
                    "
                  />

                </motion.div>

              )
            )}

          </motion.div>

        </div>

      </div>

    </section>
  );
}