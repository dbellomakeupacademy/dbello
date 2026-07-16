'use client'

import { useEffect, useState } from 'react'
import { databases } from '@/lib/appwrite'
import Link from 'next/link'
import { Query } from 'appwrite'
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react'

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID
const WEBSITE_COLLECTION = 'website'

// Design tokens (reuse everywhere; no new colors/fonts/motifs)
const TOKENS = {
  bgDeep: '#1B1113',
  bgElevated: 'rgba(247,239,230,0.05)',
  bgElevatedBorder: 'rgba(247,239,230,0.08)',
  accent: '#C08B6A',
  accentHover: '#D7A98A',
  textPrimary: '#F7EFE6',
  textSecondary: '#D9C7BE',
  textTertiary: '#B79E92',
  shadeTones: ['#F2DED0', '#E7C6B4', '#D9A98A', '#C4876A', '#B6704F', '#8B5A45', '#7A4A36', '#9C6B4E', '#DDB08F', '#EAD1BE'],
}

export default function Navbar() {
  const [navbarData, setNavbarData] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)


  /* ---------------- FETCH CMS DATA ---------------- */
  useEffect(() => {
    const fetchNavbar = async () => {
      try {
        if (!databases) return

        const res = await databases.listDocuments(
          DATABASE_ID,
          WEBSITE_COLLECTION,
          [Query.limit(1)]
        )

        if (res.documents.length) {
          setNavbarData(res.documents[0])
        }
      } catch (error) {
        console.error('Navbar CMS load failed:', error)
      }
    }

    fetchNavbar()
  }, [])


  useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth >= 1024) {
      setMenuOpen(false)
    }
  }

  window.addEventListener("resize", handleResize)
  return () => window.removeEventListener("resize", handleResize)
}, [])

  return (

<header className="bnmi-font-body fixed top-0 left-0 w-full z-50 overflow-x-hidden">

  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap');

    .bnmi-font-display{
      font-family:'Fraunces', Georgia, serif;
      font-optical-sizing:auto;
    }

    .bnmi-font-body{
      font-family:'Manrope', system-ui, sans-serif;
    }

    .navbar-glass{
      background:${TOKENS.bgElevated};
      backdrop-filter:blur(18px);
      border:1px solid ${TOKENS.bgElevatedBorder};
    }

    .accent-hover{
      transition:all .35s ease;
      color:${TOKENS.textPrimary};
    }

    .accent-hover:hover{
      color:${TOKENS.accentHover};
    }

    .btn-lift{
      transition:transform .35s ease, box-shadow .35s ease, background-color .35s ease, border-color .35s ease, color .35s ease;
    }

    .btn-lift:hover{
      transform:translateY(-2px);
      box-shadow:0 18px 40px rgba(192,139,106,0.22);
    }

    .logo-hover{
      transition:transform .35s ease;
    }

    .logo-hover:hover{
      transform:scale(1.05);
    }

    .focus-ring{
      outline:none;
      box-shadow:0 0 0 3px rgba(192,139,106,0.25);
    }

    @media (prefers-reduced-motion: reduce){
      .accent-hover,
      .btn-lift,
      .logo-hover{
        transition:none!important;
      }
      .heroFade{
        animation:none!important;
        transform:none!important;
        opacity:1!important;
      }
    }
  `}</style>


  {/* GOLD GLOW */}

  <div
    className="absolute inset-x-0 top-0 h-24 pointer-events-none opacity-20"
    style={{
      background:
        `radial-gradient(circle at top,${TOKENS.accent} 0%,transparent 70%), radial-gradient(circle at 80% 10%, rgba(208,166,138,0.25) 0%, transparent 55%)`,
    }}
  />

  <div className="navbar-glass">


    {/* ================= TOP BAR START ================= */}

      <div className="border-b" style={{ borderColor: 'rgba(247,239,230,0.08)' }}>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">


    <div className="flex flex-col lg:flex-row items-center justify-between gap-4">

      {/* ================= LEFT LOGO (DESKTOP) + MOBILE LOGO TOP ================= */}

      <div className="flex items-center gap-4 logo-hover">

        {navbarData?.logoUrl ? (

          <img
            src={navbarData.logoUrl}
            alt="Logo"
className="h-14 sm:h-16 lg:h-20 w-auto object-cover rounded-full"
          />

        ) : (

          <div
            className="
              w-20
              h-20
              rounded-full
              border
              border-[#C9A24B]/25
              bg-white/5
              backdrop-blur-xl
              flex
              items-center
              justify-center
            "
          >
            <GraduationCap
              size={40}
              className=""
            />
          </div>

        )}

      </div>

      {/* ================= CENTER TEXT ================= */}

      <div className="text-center px-6 flex-1 lg:flex lg:items-center lg:justify-center">

        {/* Mobile-only: show the name/text under the logo */}
        <div className="lg:hidden">
        <span
  className="block uppercase tracking-[0.35em] text-[10px] sm:text-[11px] mb-2"
  style={{ color: TOKENS.accent }}
>
            Excellence • Innovation • Success
          </span>

          <h1
            className="
              bnmi-font-display
              text-[#FBF9F4]
              text-xl sm:text-2xl md:text-3xl lg:text-5xl
              font-bold
              leading-tight
            "
          >
            {navbarData?.topBarText || "D BELLO MAKEUP STUDIOS & ACADEMY"}
          </h1>
        </div>

        {/* Desktop/tablet: keep original look (text in center) */}
        <div className="hidden lg:block">
          <span
            className="
              block
              uppercase
              tracking-[0.35em]
              text-[11px]
              color: TOKENS.accent
              mb-3
            "
          >
            Excellence • Innovation • Success
          </span>

          <h1
            className="
              bnmi-font-display
              text-[#FBF9F4]
             text-xl sm:text-2xl md:text-3xl lg:text-5xl
              font-bold
              leading-tight
            "
          >
            {navbarData?.topBarText || "D BELLO MAKEUP STUDIOS & ACADEMY"}
          </h1>
        </div>

      </div>


    </div>

  </div>

</div>

{/* ================= MENU BAR START ================= */}
<div className="border-b border-white/5">

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="h-[78px] flex items-center justify-between">

      {/* ================= NAVIGATION ================= */}

      <nav className="hidden lg:flex items-center gap-10">

        <NavItem title="HOME" href="/" />
        <NavItem title="ABOUT" href="/aboutus" />
        <NavItem title="COURSES" href="/#courses" />
        {/* <NavItem title="CERTIFICATION" href="/certificate-demo" />
        <NavItem title="VERIFICATION" href="/verify/verification" /> */}
        {/* <NavItem title="FRANCHISE" href="/franchise/signup" /> */}
        <NavItem title="CONTACT" href="/contact" />

      </nav>

      {/* ================= RIGHT SIDE ================= */}

      <div className="hidden lg:flex items-center gap-5">

        {/* LOGIN */}

        <Link
          href="/login/institute"
          className="
              nav-btn
              px-7
              py-3
              rounded-full
              border
              border-[#C9A24B]
              bg-[#C9A24B]
              text-[#0A1229]
              font-semibold
              hover:bg-transparent
              hover:text-[#C9A24B]
              transition-all
              duration-300
            "
        >
          Login
        </Link>

        {/* STUDENT LOGIN */}

        {/* <Link href="/student/login">

          <button
            className="
              nav-btn
              px-7
              py-3
              rounded-full
              border
              border-[#C9A24B]
              bg-[#C9A24B]
              text-[#0A1229]
              font-semibold
              hover:bg-transparent
              hover:text-[#C9A24B]
              transition-all
              duration-300
            "
          >
            Student Login
          </button>

        </Link> */}

      </div>

      {/* ================= MOBILE MENU BUTTON ================= */}

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="
          lg:hidden
          w-12
          h-12
          rounded-xl
          border
          border-[#C9A24B]/30
          bg-white/5
          backdrop-blur-xl
          flex
          items-center
          justify-center
          text-[#C9A24B]
          hover:bg-[#C9A24B]/10
          transition-all
          duration-300
        "
      >

        {menuOpen ? (
          <X size={24} />
        ) : (
          <Menu size={24} />
        )}

      </button>

    </div>

  </div>

</div>



{/* ================= MOBILE MENU START ================= */}

<div
  className={`lg:hidden overflow-hidden transition-all duration-500 ${
    menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
  }`}
>

  <div
    className="
      lg:hidden
      bg-[#0A1229]/95
      backdrop-blur-2xl
      border-t
      border-[#C9A24B]/15
      shadow-2xl
    "
  >

    <div className="px-6 py-8 flex flex-col">

      {/* MENU ITEMS */}

      <div className="flex flex-col">

        <MobileNav href="/" title="HOME" />
        <MobileNav href="/aboutus" title="ABOUT" />
        <MobileNav href="/#courses" title="COURSES" />
        <MobileNav href="/certificate-demo" title="CERTIFICATION" />
        <MobileNav href="/verify/verification" title="VERIFICATION" />
        <MobileNav href="/franchise/signup" title="FRANCHISE FORM" />
        <MobileNav href="/contact" title="CONTACT" />

      </div>

      {/* GOLD DIVIDER */}

      <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#C9A24B]/50 to-transparent" />

      {/* LOGIN BUTTONS */}

      <div className="flex flex-col gap-4">

        {/* INSTITUTE LOGIN */}

        <Link
          href="/login/institute"
          className="
            w-full
            text-center
            py-3.5
            rounded-xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            text-[#FBF9F4]
            font-medium
            hover:border-[#C9A24B]/40
            hover:text-[#C9A24B]
            transition-all
            duration-300
          "
          onClick={() => setMenuOpen(false)}
        >
          Institute Login
        </Link>

        {/* STUDENT LOGIN */}

        <Link
          href="/student/login"
          onClick={() => setMenuOpen(false)}
        >

          <button
            className="
              w-full
              sm:w-auto

              py-3.5
              rounded-xl
              bg-[#C9A24B]
              text-[#0A1229]
              font-semibold
              hover:bg-[#d6b15a]
              transition-all
              duration-300
              shadow-[0_12px_35px_rgba(201,162,75,.25)]
            "
          >
            Student Login
          </button>

        </Link>

      </div>

      {/* FOOTER TEXT */}

      <div className="mt-8 text-center">

        <p className="text-xs tracking-[0.25em] uppercase text-[#C9A24B]/80">
          Excellence • Innovation • Success
        </p>

      </div>

    </div>

  </div>


</div>

</div>

</header>

  )
}
/* ================= NAV ITEM ================= */

function NavItem({ title, href }) {
  return (
    <Link
      href={href}
      className="
        relative
        group
        text-[15px]
        font-medium
        tracking-[0.12em]
        uppercase
        text-[#FBF9F4]
        transition-all
        duration-300
      "
    >
      <span className="group-hover:text-[#C9A24B] transition-colors duration-300">
        {title}
      </span>

      <span
        className="
          absolute
          left-0
          -bottom-2
          h-[2px]
          w-0
          bg-[#C9A24B]
          transition-all
          duration-300
          group-hover:w-full
        "
      />
    </Link>
  )
}

/* ================= DROPDOWN ================= */

function NavDropdown({ title, href }) {
  return (
    <Link
      href={href}
      className="
        relative
        group
        flex
        items-center
        gap-2
        text-[15px]
        uppercase
        tracking-[0.12em]
        text-[#FBF9F4]
        transition-all
        duration-300
      "
    >
      <span className="group-hover:text-[#C9A24B] transition-colors duration-300">
        {title}
      </span>

      <ChevronDown
        size={16}
        className="transition-transform duration-300 group-hover:rotate-180 group-hover:text-[#C9A24B]"
      />

      <span
        className="
          absolute
          left-0
          -bottom-2
          h-[2px]
          w-0
          bg-[#C9A24B]
          transition-all
          duration-300
          group-hover:w-full
        "
      />
    </Link>
  )
}

/* ================= MOBILE NAV ================= */

function MobileNav({ title, href }) {
  return (
    <Link
      href={href}
      className="
        group
        flex
        items-center
        justify-between
        py-4
        border-b
        border-white/5
        text-[#FBF9F4]
        uppercase
        tracking-[0.15em]
        text-[14px]
        font-medium
        transition-all
        duration-300
      "
    >
      <span className="group-hover:text-[#C9A24B] transition-colors duration-300">
        {title}
      </span>

      <span
        className="
          w-8
          h-8
          rounded-full
          border
          border-[#C9A24B]/25
          flex
          items-center
          justify-center
          text-[#C9A24B]
          opacity-0
          -translate-x-2
          group-hover:opacity-100
          group-hover:translate-x-0
          transition-all
          duration-300
        "
      >
        →
      </span>
    </Link>
  )
}
