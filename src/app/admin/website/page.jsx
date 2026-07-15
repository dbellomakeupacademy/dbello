'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Users,
  Award,
  BookOpen,
  IndianRupee,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  UserPlus,
  FileCheck2,
  Wallet,
  ChevronRight,
  Droplet,
} from 'lucide-react'

/* ================= SHADE-TRAIL PALETTE ================= */
/* The brand's signature motif — reused here as avatar rings, chart bars, and dividers */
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

/* ================= SAMPLE DATA ================= */
/* Replace with live Appwrite queries scoped to the logged-in institute's franchiseId */

const STATS = [
  {
    label: 'Enrolled Students',
    value: '286',
    delta: '+12.4%',
    up: true,
    icon: Users,
  },
  {
    label: 'Active Courses',
    value: '14',
    delta: '+2',
    up: true,
    icon: BookOpen,
  },
  {
    label: 'Certificates Issued',
    value: '193',
    delta: '+8.1%',
    up: true,
    icon: Award,
  },
  {
    label: 'This Month Revenue',
    value: '₹4,82,000',
    delta: '-3.2%',
    up: false,
    icon: IndianRupee,
  },
]

const ENROLLMENT_TREND = [
  { month: 'Feb', value: 32 },
  { month: 'Mar', value: 41 },
  { month: 'Apr', value: 38 },
  { month: 'May', value: 52 },
  { month: 'Jun', value: 47 },
  { month: 'Jul', value: 61 },
]

const RECENT_STUDENTS = [
  { name: 'Ritika Sharma', course: 'Advanced Bridal Makeup', joined: 'Jul 14, 2026', status: 'Active' },
  { name: 'Priya Nair', course: 'HD & Airbrush Makeup', joined: 'Jul 12, 2026', status: 'Active' },
  { name: 'Ananya Das', course: 'Hair Styling Pro', joined: 'Jul 10, 2026', status: 'Pending Fee' },
  { name: 'Simran Kaur', course: 'Advanced Bridal Makeup', joined: 'Jul 08, 2026', status: 'Active' },
  { name: 'Meher Iqbal', course: 'Nail Art Certification', joined: 'Jul 05, 2026', status: 'Completed' },
]

const QUICK_ACTIONS = [
  { label: 'Add Student', icon: UserPlus },
  { label: 'Issue Certificate', icon: FileCheck2 },
  { label: 'Request Payout', icon: Wallet },
]

const STATUS_STYLES = {
  Active: 'text-[#8FBF9F] bg-[#8FBF9F]/10 border-[#8FBF9F]/20',
  'Pending Fee': 'text-[#D7A98A] bg-[#D7A98A]/10 border-[#D7A98A]/20',
  Completed: 'text-[#B79E92] bg-[#F7EFE6]/8 border-[#F7EFE6]/12',
}

export default function InstituteDashboard() {
  const router = useRouter()

  const [instituteName, setInstituteName] = useState('D Bello Makeup & Salon Academy')
  const [query, setQuery] = useState('')

  /* Read institute display name from local session if present — read-only, no logic added */
  useEffect(() => {
    try {
      const stored = localStorage.getItem('instituteName')
      if (stored) setInstituteName(stored)
    } catch (err) {
      // ignore if localStorage unavailable
    }
  }, [])

  const filteredStudents = useMemo(() => {
    if (!query.trim()) return RECENT_STUDENTS
    return RECENT_STUDENTS.filter((s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.course.toLowerCase().includes(query.toLowerCase())
    )
  }, [query])

  const maxTrend = Math.max(...ENROLLMENT_TREND.map((d) => d.value))

  const handleLogout = () => {
    router.push('/login/institute')
  }

  return (
    <div className="min-h-screen bg-[#1B1113] text-[#F7EFE6]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..700&family=Manrope:wght@400;500;600;700&display=swap');

        .bnmi-font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
        .bnmi-font-body { font-family: 'Manrope', system-ui, sans-serif; }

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
          border-color: #C08B6A;
          box-shadow: 0 0 0 4px rgba(192, 139, 106, 0.16);
        }

        .bnmi-hero-btn {
          transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
        }
        .bnmi-hero-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(192, 139, 106, 0.35);
        }

        .bnmi-hero-fade {
          animation: bnmiHeroFade 0.7s ease-out both;
        }
        .bnmi-hero-fade.delay-1 { animation-delay: 0.08s; }
        .bnmi-hero-fade.delay-2 { animation-delay: 0.16s; }
        .bnmi-hero-fade.delay-3 { animation-delay: 0.24s; }

        @keyframes bnmiHeroFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .bnmi-hero-fade { animation: none !important; }
          .bnmi-hero-btn:hover { transform: none; }
        }

        a:focus-visible, button:focus-visible, input:focus-visible {
          outline: 2px solid #C08B6A;
          outline-offset: 2px;
        }

        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: rgba(192,139,106,0.35); border-radius: 8px; }
      `}</style>

      {/* Ambient rose-gold glows */}
      <div
        className="fixed top-[-10%] left-[20%] w-[700px] h-[700px] rounded-full blur-[170px] opacity-[0.10] pointer-events-none"
        style={{ background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)' }}
      />
      <div
        className="fixed bottom-[-15%] right-[-5%] w-[550px] h-[550px] rounded-full blur-[150px] opacity-[0.09] pointer-events-none"
        style={{ background: 'radial-gradient(circle,#D7A98A 0%,transparent 70%)' }}
      />
      {/* Faint grid texture */}
      <div
        className="fixed inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#C08B6A 1px, transparent 1px),linear-gradient(90deg,#C08B6A 1px, transparent 1px)',
          backgroundSize: '70px 70px',
        }}
      />

      {/* ================= MAIN ================= */}
      <main className="flex-1 relative z-10 px-5 sm:px-8 lg:px-12 py-8 max-w-[1400px] mx-auto w-full">

        {/* ---------- TOPBAR ---------- */}
        <div className="bnmi-hero-fade flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="bnmi-font-body text-sm text-[#B79E92]">Welcome back</p>
            <h1 className="bnmi-font-display text-3xl sm:text-[34px] font-semibold mt-1">
              {instituteName}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <label className="bnmi-search-box bnmi-glass-card flex items-center gap-2.5 rounded-2xl px-4 py-3 w-full sm:w-72">
              <Search size={17} className="text-[#B79E92] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search students, courses…"
                className="bnmi-font-body bg-transparent outline-none text-sm text-[#F7EFE6] placeholder:text-[#B79E92] w-full"
              />
            </label>

            <button
              aria-label="Notifications"
              className="bnmi-glass-card relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 hover:border-[#C08B6A]/30 transition-colors"
            >
              <Bell size={18} className="text-[#D9C7BE]" />
              <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#C08B6A]" />
            </button>

            <button
              onClick={handleLogout}
              className="hidden md:flex items-center gap-3 bnmi-glass-card rounded-2xl pl-2 pr-4 py-2 hover:border-[#C08B6A]/30 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#C08B6A]/20 border border-[#C08B6A]/30 flex items-center justify-center bnmi-font-display text-sm font-semibold text-[#C08B6A]">
                DB
              </div>
              <div className="leading-tight text-left">
                <p className="bnmi-font-body text-sm font-semibold">Franchise Owner</p>
                <p className="bnmi-font-body text-xs text-[#B79E92]">Log out</p>
              </div>
            </button>
          </div>
        </div>

        {/* ---------- STAT CARDS ---------- */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {STATS.map(({ label, value, delta, up, icon: Icon }, i) => (
            <div
              key={label}
              className={`bnmi-hero-fade delay-${Math.min(i, 3)} bnmi-glass-card rounded-3xl p-6 hover:border-[#C08B6A]/25 transition-colors duration-300`}
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#C08B6A]/12 border border-[#C08B6A]/20 flex items-center justify-center">
                  <Icon size={19} className="text-[#C08B6A]" />
                </div>
                <span
                  className={`bnmi-font-body flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    up
                      ? 'text-[#8FBF9F] bg-[#8FBF9F]/10 border-[#8FBF9F]/20'
                      : 'text-[#D48A8A] bg-[#D48A8A]/10 border-[#D48A8A]/20'
                  }`}
                >
                  {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {delta}
                </span>
              </div>

              <p className="bnmi-font-display text-3xl font-semibold mt-5">{value}</p>
              <p className="bnmi-font-body text-sm text-[#B79E92] mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* ---------- CHART + QUICK ACTIONS ---------- */}
        <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-5">

          {/* Enrollment trend */}
          <div className="bnmi-hero-fade delay-1 bnmi-glass-card xl:col-span-2 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="bnmi-font-display text-xl font-semibold">Enrollment Trend</h2>
                <p className="bnmi-font-body text-sm text-[#B79E92] mt-1">New students enrolled per month</p>
              </div>
              <Droplet size={18} className="text-[#C08B6A]" />
            </div>

            <div className="flex items-end justify-between gap-3 h-48">
              {ENROLLMENT_TREND.map((d, i) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-3 h-full justify-end">
                  <span className="bnmi-font-body text-xs text-[#D9C7BE] font-semibold">{d.value}</span>
                  <div
                    className="w-full max-w-[36px] rounded-t-xl transition-all duration-500"
                    style={{
                      height: `${(d.value / maxTrend) * 100}%`,
                      backgroundColor: SHADE_TRAIL[(SHADE_TRAIL.length - 1) - (i % SHADE_TRAIL.length)],
                      boxShadow: '0 8px 24px rgba(192,139,106,0.15)',
                    }}
                  />
                  <span className="bnmi-font-body text-xs text-[#B79E92]">{d.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bnmi-hero-fade delay-2 bnmi-glass-card rounded-3xl p-6 sm:p-8 flex flex-col">
            <h2 className="bnmi-font-display text-xl font-semibold mb-1">Quick Actions</h2>
            <p className="bnmi-font-body text-sm text-[#B79E92] mb-6">Common tasks, one tap away</p>

            <div className="space-y-3 flex-1">
              {QUICK_ACTIONS.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  className="bnmi-font-body w-full flex items-center gap-3 rounded-2xl border border-[#F7EFE6]/10 bg-[#F7EFE6]/[0.03] px-4 py-3.5 text-sm font-medium text-[#F7EFE6] hover:border-[#C08B6A]/30 hover:bg-[#C08B6A]/8 transition-colors"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#C08B6A]/12 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#C08B6A]" />
                  </span>
                  {label}
                  <ChevronRight size={15} className="ml-auto text-[#B79E92]" />
                </button>
              ))}
            </div>

            <button className="bnmi-hero-btn bnmi-font-body mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#C08B6A] hover:bg-[#D7A98A] text-[#1B1113] font-bold py-3.5 shadow-[0_10px_30px_rgba(192,139,106,0.25)]">
              <Plus size={17} />
              New Enrollment
            </button>
          </div>
        </div>

        {/* ---------- RECENT STUDENTS ---------- */}
        <div className="bnmi-hero-fade delay-3 bnmi-glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="bnmi-font-display text-xl font-semibold">Recent Students</h2>
              <p className="bnmi-font-body text-sm text-[#B79E92] mt-1">Latest enrollments across your batches</p>
            </div>
            <button className="bnmi-font-body hidden sm:flex items-center gap-1 text-sm font-semibold text-[#C08B6A] hover:text-[#D7A98A] transition-colors">
              View all
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="overflow-x-auto -mx-2">
            <table className="w-full min-w-[560px] bnmi-font-body text-sm">
              <thead>
                <tr className="text-left text-[#B79E92] border-b border-[#F7EFE6]/8">
                  <th className="font-medium py-3 px-2">Student</th>
                  <th className="font-medium py-3 px-2">Course</th>
                  <th className="font-medium py-3 px-2">Joined</th>
                  <th className="font-medium py-3 px-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-[#B79E92]">
                      No students match "{query}" — try a different name or course.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((s, i) => (
                    <tr key={s.name} className="border-b border-[#F7EFE6]/5 last:border-0 hover:bg-[#F7EFE6]/[0.03] transition-colors">
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center bnmi-font-display text-xs font-semibold text-[#1B1113] shrink-0"
                            style={{ backgroundColor: SHADE_TRAIL[i % SHADE_TRAIL.length] }}
                          >
                            {s.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                          </div>
                          <span className="font-medium text-[#F7EFE6]">{s.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-[#D9C7BE]">{s.course}</td>
                      <td className="py-4 px-2 text-[#B79E92]">{s.joined}</td>
                      <td className="py-4 px-2">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[s.status]}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="bnmi-font-body text-center text-xs text-[#8B5A45] mt-8 pb-4">
          © {new Date().getFullYear()} D BELLO MAKEUP & SALON ACADEMY — Institute Portal
        </p>
      </main>
    </div>
  )
}