'use client'

import { useState, useEffect } from 'react'
import { account, databases } from '@/lib/appwrite'
import { useRouter } from 'next/navigation'
import { Query } from 'appwrite'
import { Eye, EyeOff, Droplet, Sparkles } from 'lucide-react'

const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID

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

export default function InstituteLogin() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  /* ---------------- AUTO FILL FROM URL ---------------- */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    const urlEmail = params.get('email')
    const urlPassword = params.get('password')

    // Avoid cascading renders by batching updates.
    if (urlEmail || urlPassword) {
      if (urlEmail) setEmail(urlEmail)
      if (urlPassword) setPassword(urlPassword)
    }
  }, [])

  /* ---------------- LOGIN ---------------- */
  const login = async (e) => {
    e.preventDefault()

    if (loading) return

    setLoading(true)

    try {
      // DELETE OLD SESSION FIRST
      try {
        await account.deleteSession('current')
      } catch (err) {
        // ignore if no session exists
      }

      // CREATE NEW SESSION
      await account.createEmailPasswordSession(email, password)

      /* ---------------- ADMIN LOGIN ---------------- */
      if (email === 'dbellomakeupacademy773@gmail.com') {
        localStorage.setItem('adminAuth', 'true')

        setTimeout(() => {
          router.push('/admin')
        }, 500)

        return
      }

      /* ---------------- FRANCHISE CHECK ---------------- */
      const res = await databases.listDocuments(
        DATABASE_ID,
        'franchise_approved',
        [Query.equal('email', email)]
      )

      if (!res.documents.length) {
        alert('Your franchise is not approved yet')

        await account.deleteSession('current')

        setLoading(false)
        return
      }

      /* ---------------- NORMAL USER LOGIN ---------------- */
      router.push('/login/institute/dashboard')
    } catch (error) {
      console.error(error)
      alert(error?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#1B1113] flex items-center justify-center p-5 overflow-hidden">
      {/* Background Glow */}
      <div
        className="absolute w-[900px] h-[900px] rounded-full blur-[170px] opacity-[0.14] pointer-events-none"
        style={{
          background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)'
        }}
      />

      {/* Faint accent grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#C08B6A 1px, transparent 1px),linear-gradient(90deg,#C08B6A 1px, transparent 1px)",
          backgroundSize: "70px 70px"
        }}
      />

      {/* Main Card */}
      <div className="bnmi-hero-fade relative w-full max-w-7xl bnmi-glass-card rounded-[40px] overflow-hidden shadow-[0_35px_80px_rgba(0,0,0,0.35)]">
        <div className="grid lg:grid-cols-2">
          {/* ================= LEFT PANEL (FORM) ================= */}
          <div className="relative flex flex-col justify-between px-8 sm:px-12 lg:px-16 py-10 lg:py-14">
            {/* Logo + Heading */}
            <div>
              <div className="flex items-center justify-between">
                <div className="px-6 py-3 rounded-full border border-[#F7EFE6]/15 bg-[#F7EFE6]/5 shadow-sm">
                  <img src="/login-image.jpeg" alt="logo" className="h-8 object-contain" />
                </div>
              </div>

              <div className="mt-10">
                <h1 className="bnmi-font-display text-4xl sm:text-5xl font-semibold text-[#F7EFE6] leading-tight">
                  Institute
                  <br />
                  Login
                </h1>
                <p className="mt-3 text-[#D9C7BE] text-base sm:text-lg bnmi-font-body">
                  Secure, shade-matched access to your D BELLO MAKEUP portal
                </p>
              </div>
            </div>

            {/* ================= FORM ================= */}
            <form onSubmit={login} className="mt-8 flex-1 flex flex-col bnmi-font-body">
              <div className="flex-1">
                {/* Email */}
                <label className="block">
                  <span className="text-sm font-medium text-[#D9C7BE]">Email</span>
                  <div className="bnmi-search-box mt-2 relative rounded-2xl border border-[#F7EFE6]/12 bg-[#F7EFE6]/5">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="w-full bg-transparent rounded-2xl px-5 py-4 text-[15px] text-[#F7EFE6] placeholder:text-[#B79E92] outline-none"
                    />
                  </div>
                </label>

                {/* Password */}
                <label className="block mt-5">
                  <span className="text-sm font-medium text-[#D9C7BE]">Password</span>
                  <div className="bnmi-search-box mt-2 relative rounded-2xl border border-[#F7EFE6]/12 bg-[#F7EFE6]/5">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      className="w-full bg-transparent rounded-2xl px-5 py-4 text-[15px] text-[#F7EFE6] placeholder:text-[#B79E92] outline-none pr-14"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center bg-[#F7EFE6]/5 hover:bg-[#F7EFE6]/10 border border-[#F7EFE6]/12 text-[#D9C7BE]"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </label>

                {/* Helper */}
                <div className="mt-4 text-sm text-[#B79E92] flex items-center gap-2">
                  <Droplet size={14} className="text-[#C08B6A] shrink-0" />
                  Use your registered institute email to continue.
                </div>
              </div>

              {/* Login Button pinned bottom */}
              <div className="mt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="bnmi-hero-btn w-full rounded-[22px] bg-[#C08B6A] hover:bg-[#D7A98A] transition-all duration-300 font-bold tracking-wide text-[#1B1113] shadow-[0_10px_30px_rgba(192,139,106,0.25)] hover:shadow-[0_15px_40px_rgba(192,139,106,0.4)] hover:-translate-y-0.5 px-6 py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {loading ? 'Logging in...' : 'Login'}
                </button>

                <div className="mt-4 flex justify-between items-center text-xs sm:text-sm text-[#B79E92]">
                  <p>© {new Date().getFullYear()} D BELLO MAKEUP & SALON ACADEMY </p>
                  <p className="hover:text-[#C08B6A] cursor-pointer transition">Secure Login</p>
                </div>
              </div>
            </form>
          </div>

          {/* ================= RIGHT PANEL (IMAGE) ================= */}
          <div className="hidden lg:block relative p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3A2620] via-[#2A1A17] to-[#1B1113] rounded-l-[60px]" />

            <div className="relative h-full rounded-[36px] overflow-hidden shadow-2xl">
              <img src="/login-bg.jpeg" alt="AIIt" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/20" />

              {/* Top badge */}
              <div className="bnmi-glass-card absolute top-8 left-8 rounded-2xl px-5 py-3 shadow-xl flex items-start gap-3">
                <Sparkles size={16} className="text-[#C08B6A] shrink-0 mt-0.5" />
                <div>
                  <p className="bnmi-font-body text-sm font-semibold text-[#F7EFE6]">Welcome to D BELLO MAKEUP & SALON ACADEMY Portal</p>
                  <p className="bnmi-font-body text-xs text-[#D9C7BE] mt-1">Education • Certificates • Results</p>
                </div>
              </div>

              {/* Side decorative card */}
              <div className="bnmi-glass-card absolute bottom-10 left-10 w-72 rounded-3xl px-6 py-5 shadow-2xl">
                <p className="bnmi-font-body text-sm text-[#F7EFE6] font-semibold">Fast & Secure</p>
                <p className="bnmi-font-body text-xs text-[#D9C7BE] mt-1">
                  Your credentials are verified using Appwrite.
                </p>
                <div className="mt-4 flex gap-2">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="flex-1 h-2 rounded-full bg-[#F7EFE6]/15 overflow-hidden"
                    >
                      <div className="h-full w-2/3 bg-[#C08B6A] rounded-full" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Shade-trail motif — replaces the generic decorative dots */}
              <div className="absolute right-10 top-24 flex flex-col gap-3">
                {SHADE_TRAIL.slice(0, 3).map((tone, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full ring-1 ring-[#F7EFE6]/20"
                    style={{ backgroundColor: tone }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Blobs */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#C08B6A]/15 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#C08B6A]/15 blur-[120px] pointer-events-none" />
      </div>

      {/* Custom Animation */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..700&family=Manrope:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Manrope', sans-serif;
        }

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

        .bnmi-search-box {
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .bnmi-search-box:focus-within {
          border-color: #c08b6a;
          box-shadow: 0 0 0 4px rgba(192, 139, 106, 0.18);
        }

        .bnmi-hero-fade {
          animation: heroFade 0.8s ease-out both;
        }

        @keyframes heroFade {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bnmi-hero-fade {
            animation: none;
          }
        }

        img { user-select: none; -webkit-user-drag: none; }
        button { transition: 0.35s; }
        input { transition: 0.3s; }

        input:focus-visible,
        button:focus-visible {
          outline: 2px solid #c08b6a;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  )
}