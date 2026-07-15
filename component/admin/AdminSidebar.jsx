'use client'

import Link from 'next/link'
import { Menu, LayoutDashboard, Image, LogOut, Layers } from 'lucide-react'
import { account } from '@/lib/appwrite'
import { useRouter } from 'next/navigation'

export default function AdminSidebar() {
  const router = useRouter()

  const handleLogout = async () => {
  try {
    await account.deleteSession('current')
    router.replace('/login') 
  } catch (error) {
    console.error(error)
  }
}


  return (
    <aside className="w-72 min-h-screen bg-[#1B1113] border-r border-[#F7EFE6]/8 relative overflow-hidden">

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

        .bnmi-hero-btn {
          transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
        }
        .bnmi-hero-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(192, 139, 106, 0.35);
        }

        @media (prefers-reduced-motion: reduce) {
          .bnmi-hero-btn:hover { transform: none; }
        }

        a:focus-visible, button:focus-visible {
          outline: 2px solid #C08B6A;
          outline-offset: 2px;
        }
      `}</style>

      {/* Ambient rose-gold glow */}
      <div
        className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full blur-[140px] opacity-[0.12] pointer-events-none"
        style={{ background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)' }}
      />

      {/* LOGO */}
      <div className="relative z-10 p-6 border-b border-[#F7EFE6]/8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#C08B6A] flex items-center justify-center shrink-0 shadow-[0_8px_24px_rgba(192,139,106,0.3)]">
          <Menu size={18} className="text-[#1B1113]" />
        </div>
        <h1 className="bnmi-font-display text-lg font-semibold text-[#F7EFE6] leading-tight">
          D Bello Makeup
          <span className="block text-xs bnmi-font-body font-medium text-[#C08B6A] tracking-wide mt-0.5">
            Admin
          </span>
        </h1>
      </div>

      {/* SWITCH BUTTON */}
      <div className="relative z-10 p-4">
        <Link
          href="/admin/website/navbar"
          className="bnmi-hero-btn bnmi-font-body flex items-center justify-center gap-2 text-center bg-[#C08B6A] hover:bg-[#D7A98A] text-[#1B1113] py-3 rounded-2xl font-bold shadow-[0_10px_30px_rgba(192,139,106,0.25)]"
        >
          <Layers size={17} />
          Website Managements
        </Link>
      </div>

      {/* MENU */}
      <nav className="relative z-10 px-4 mt-6 space-y-1.5 bnmi-font-body">

        <MenuItem
          icon={<LayoutDashboard size={18} />}
          label="Top Banner Section"
          href="/admin/website/navbar"
        />

        <MenuItem
          icon={<Image size={18} />}
          label="Banner Section"
          href="/admin/website/hero"
        />

        <MenuItem
          icon={<Image size={18} />}
          label="Top Institute Section"
          href="/admin/website/services"
        />

        <MenuItem
          icon={<Image size={18} />}
          label="About Section"
          href="/admin/website/about"
        />
    
 <MenuItem icon={<Image size={18} />} label="Course Section" href="/admin/website/course"  />
        <MenuItem
          icon={<Image size={18} />}
          label="Testimonials Section"
          href="/admin/website/testimonials"
        />

        <MenuItem
          icon={<Image size={18} />}
          label="Team Section"
          href="/admin/website/team"
        />


        <MenuItem
          icon={<Image size={18} />}
          label="Affaliates Section"
          href="/admin/website/affalation"
        />


        <MenuItem
          icon={<Image size={18} />}
          label="Bottom Section"
          href="/admin/website/footer"
        />

      

      </nav>

      {/* LOGOUT BUTTON */}
      <div className="relative z-10 px-4 mt-10 pb-6">
        <button
          onClick={handleLogout}
          className="bnmi-font-body w-full flex items-center justify-center gap-2 bg-[#F7EFE6]/5 border border-[#F7EFE6]/10 text-[#F7EFE6] py-3 rounded-2xl font-semibold hover:bg-[#8B5A45]/20 hover:border-[#8B5A45]/40 hover:text-[#F7EFE6] transition-colors"
        >
          <LogOut size={16} className="text-[#D9C7BE]" />
          Logout
        </button>
      </div>

    </aside>
  )
}

function MenuItem({ icon, label, href }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-2xl text-[#D9C7BE]
                 hover:bg-[#C08B6A]/10 hover:text-[#F7EFE6] transition-colors font-medium border border-transparent hover:border-[#C08B6A]/20"
    >
      <span className="text-[#C08B6A]">{icon}</span>
      <span>{label}</span>
    </Link>
  )
}

   