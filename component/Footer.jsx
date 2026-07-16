'use client'

import { useEffect, useRef, useState } from 'react'
import { databases } from '@/lib/appwrite'
import { Query } from 'appwrite'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {
  faFacebookF,
  faInstagram,
  faYoutube,
  faLinkedinIn,
} from '@fortawesome/free-brands-svg-icons'

import {
  GraduationCap,
  MapPinned,
  Phone,
  Mail,
} from 'lucide-react'

import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const DATABASE_ID =
  process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID

const COLLECTION_ID = 'website'

/* Shade-trail swatch tones — reused across the site as the brand's signature motif */
const SHADE_TRAIL = [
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

export default function Footer() {

  const footerRef = useRef(null)

  const [data, setData] = useState(null)

  /* ================= FETCH ================= */

  useEffect(() => {

    const fetchData = async () => {

      try {

        if (!databases || !DATABASE_ID)
          return

        const res =
          await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [Query.limit(1)]
          )

        if (res.documents.length) {

          setData(res.documents[0])

        }

      } catch (error) {

        console.error(
          'Footer fetch failed:',
          error
        )

      }
    }

    fetchData()

  }, [])

  /* ================= GSAP ================= */

  useEffect(() => {

    if (!footerRef.current) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {

      gsap.set(
        footerRef.current.querySelectorAll('.footer-anim'),
        { opacity: 1, y: 0 }
      )

      return

    }

    gsap.fromTo(
      footerRef.current.querySelectorAll(
        '.footer-anim'
      ),
      {
        opacity: 0,
        y: 60,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
        },
      }
    )

  }, [data])

  if (!data) return null

  return (
    <footer
      ref={footerRef}
      className="
        relative
        overflow-hidden
        bg-[#1B1113]
        text-[#F7EFE6]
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

        .bnmi-social-icon:focus-visible,
        .bnmi-verify-btn:focus-visible,
        .bnmi-footer-link:focus-visible {
          outline: 2px solid #C08B6A;
          outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-anim {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* BG GLOW — soft rose-gold radial glow */}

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

      {/* GRID — faint accent-colored grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C08B6A 1px, transparent 1px),linear-gradient(90deg,#C08B6A 1px, transparent 1px)",
          backgroundSize: "70px 70px"
        }}
      />

      {/* ================= MAIN ================= */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          md:px-10
          py-24
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-5
          gap-14
        "
      >

        {/* ================= LOGO ================= */}

        <div className="footer-anim">

          {/* LOGO */}
          <div className="flex items-center gap-4">

            <div
              className="
                w-14
                h-14
                rounded-full
                bg-[#C08B6A]
                flex
                items-center
                justify-center
                shadow-[0_10px_30px_rgba(192,139,106,0.25)]
              "
            >
              <GraduationCap
                className="text-[#1B1113]"
                size={28}
              />
            </div>

            <div>

              <h2
                className="
                  bnmi-font-display
                  text-2xl
                  font-semibold
                  text-[#F7EFE6]
                "
              >
                D BELLO MAKEUP 
              </h2>

              <p
                className="
                  text-[#C08B6A]
                  font-semibold
                  text-sm
                  bnmi-font-body
                "
              >
                Franchise Provider
              </p>

            </div>

          </div>

          {/* ABOUT */}
          <p
            className="
              bnmi-font-body
              mt-8
              text-[#D9C7BE]
              leading-9
              text-[16px]
            "
          >
            {data.footerAboutText}
          </p>

          {/* SHADE TRAIL — signature motif, doubles as a soft divider */}
          <div className="flex items-center gap-2 mt-8">

            {SHADE_TRAIL.map((tone, i) => (

              <span
                key={i}
                className="
                  w-3
                  h-3
                  rounded-full
                  shrink-0
                  ring-1
                  ring-[#F7EFE6]/10
                "
                style={{ backgroundColor: tone }}
              />

            ))}

          </div>

          {/* SOCIAL */}
          <div className="flex gap-4 mt-8">

            {[
              faFacebookF,
              faInstagram,
              faYoutube,
              faLinkedinIn,
            ].map((icon, i) => (

              <a
                key={i}
                href="#"
                className="
                  bnmi-social-icon
                  bnmi-glass-card
                  w-14
                  h-14
                  rounded-full
                  flex
                  items-center
                  justify-center
                  text-[#C08B6A]
                  hover:bg-[#C08B6A]
                  hover:text-[#1B1113]
                  hover:border-[#C08B6A]
                  transition-all
                  duration-300
                "
              >

                <FontAwesomeIcon icon={icon} />

              </a>

            ))}

          </div>

        </div>

        {/* ================= ABOUT ================= */}

        <div className="footer-anim">

          <h3
            className="
              bnmi-font-display
              text-2xl
              font-semibold
              mb-8
              text-[#F7EFE6]
            "
          >
            About D Bello Makeup
          </h3>

          <ul
            className="
              bnmi-font-body
              space-y-5
              text-[#D9C7BE]
              font-medium
            "
          >

            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">
              About Us
            </li>

            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">
              Franchise Registration
            </li>

            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">
              Become A Teacher
            </li>

            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">
              All Institutes
            </li>

            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">
              Contact Us
            </li>

          </ul>

        </div>

        {/* ================= COURSES ================= */}

        <div className="footer-anim">

          <h3
            className="
              bnmi-font-display
              text-2xl
              font-semibold
              mb-8
              text-[#F7EFE6]
            "
          >
            Popular Courses
          </h3>

          <ul
            className="
              bnmi-font-body
              space-y-5
              text-[#D9C7BE]
              font-medium
            "
          >

            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">Development</li>
            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">Arts & Design</li>
            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">Visual Design</li>
            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">Graphic Design</li>
            <li className="bnmi-footer-link hover:text-[#C08B6A] transition cursor-pointer">Digital Marketing</li>

          </ul>

        </div>

        {/* ================= CONTACT ================= */}

        <div className="footer-anim">

          <h3
            className="
              bnmi-font-display
              text-2xl
              font-semibold
              mb-8
              text-[#F7EFE6]
            "
          >
            Contact Info
          </h3>

          <div className="bnmi-font-body space-y-8">

            {/* ADDRESS */}
            <div className="flex gap-4">

              <MapPinned
                className="
                  text-[#C08B6A]
                  shrink-0
                  mt-1
                "
              />

              <p
                className="
                  text-[#D9C7BE]
                  leading-8
                "
              >
                {data.footerAddress}
              </p>

            </div>

            {/* PHONE */}
            <div className="flex gap-4">

              <Phone
                className="
                  text-[#C08B6A]
                  shrink-0
                  mt-1
                "
              />

              <p
                className="
                  text-[#D9C7BE]
                "
              >
                {data.footerPhone}
              </p>

            </div>

            {/* EMAIL */}
            <div className="flex gap-4">

              <Mail
                className="
                  text-[#C08B6A]
                  shrink-0
                  mt-1
                "
              />

              <p
                className="
                  text-[#D9C7BE]
                "
              >
                {data.footerEmail}
              </p>

            </div>

          </div>

        </div>

        {/* ================= APP / BUTTON ================= */}

        <div className="footer-anim">

          <h3
            className="
              bnmi-font-display
              text-2xl
              font-semibold
              mb-8
              text-[#F7EFE6]
            "
          >
            Verification
          </h3>

          <p
            className="
              bnmi-font-body
              text-[#D9C7BE]
              leading-9
            "
          >
            Verify student certificates and
            institute records directly from
            our portal.
          </p>

          {/* BUTTON */}
          <Link href="/verify/verification">

            <button
              className="
                bnmi-verify-btn
                bnmi-font-body
                mt-8
                w-full
                bg-[#C08B6A]
                hover:bg-[#D7A98A]
                text-[#1B1113]
                py-5
                rounded-2xl
                font-bold
                tracking-wide
                transition-all
                duration-300
                shadow-[0_10px_30px_rgba(192,139,106,0.25)]
                hover:shadow-[0_15px_40px_rgba(192,139,106,0.4)]
                hover:-translate-y-0.5
              "
            >
              STUDENT VERIFICATION
            </button>

          </Link>

        </div>

      </div>

      {/* ================= COPYRIGHT ================= */}

      <div
        className="
          relative
          z-10
          border-t
          border-[#F7EFE6]/10
          py-7
          text-center
          text-[#B79E92]
          text-sm
          bnmi-font-body
        "
      >
        © Copyright 2026 BNMI. All Rights Reserved.
      </div>

    </footer>
  )
}