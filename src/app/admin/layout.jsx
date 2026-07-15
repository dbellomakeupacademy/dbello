"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { account } from "@/lib/appwrite";

/* Shade-trail swatch tones — reused here as the loading indicator */
const SHADE_TRAIL = [
  '#F2DED0',
  '#E7C6B4',
  '#D9A98A',
  '#C4876A',
  '#B6704F',
  '#8B5A45',
];

export default function AdminLayout({ children }) {

  const router = useRouter();

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const checkSession = async () => {

      try {

        // wait a little for appwrite session restore
        await new Promise((resolve) => setTimeout(resolve, 800));

        const adminAuth = localStorage.getItem("adminAuth");

        // FIRST CHECK LOCAL STORAGE
        if (adminAuth !== "true") {
          router.replace("/login/institute");
          return;
        }

        // THEN CHECK APPWRITE SESSION
        const user = await account.get();

        if (user.email !== "dbellomakeupacademy773@gmail.com") {

          localStorage.removeItem("adminAuth");

          router.replace("/login/institute");

          return;
        }

        setLoading(false);

      } catch (error) {

        console.error(error);

        localStorage.removeItem("adminAuth");

        router.replace("/login/institute");

      }

    };

    checkSession();

  }, [router]);

  // LOADING SCREEN
  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-[#1B1113] relative overflow-hidden">

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..700&family=Manrope:wght@400;500;600;700&display=swap');

          .bnmi-font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
          .bnmi-font-body { font-family: 'Manrope', system-ui, sans-serif; }

          .bnmi-trail-dot {
            animation: bnmiTrailPulse 1.2s ease-in-out infinite;
          }
          .bnmi-trail-dot:nth-child(1) { animation-delay: 0s; }
          .bnmi-trail-dot:nth-child(2) { animation-delay: 0.1s; }
          .bnmi-trail-dot:nth-child(3) { animation-delay: 0.2s; }
          .bnmi-trail-dot:nth-child(4) { animation-delay: 0.3s; }
          .bnmi-trail-dot:nth-child(5) { animation-delay: 0.4s; }
          .bnmi-trail-dot:nth-child(6) { animation-delay: 0.5s; }

          @keyframes bnmiTrailPulse {
            0%, 100% { transform: translateY(0); opacity: 0.5; }
            50% { transform: translateY(-10px); opacity: 1; }
          }

          @media (prefers-reduced-motion: reduce) {
            .bnmi-trail-dot {
              animation: none;
              opacity: 0.85;
            }
          }
        `}</style>

        {/* Ambient rose-gold glow */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.12] pointer-events-none"
          style={{ background: 'radial-gradient(circle,#C08B6A 0%,transparent 70%)' }}
        />

        <div className="relative z-10 text-center">

          {/* Shade-trail loading indicator */}
          <div className="flex items-center justify-center gap-2.5 mb-6">
            {SHADE_TRAIL.map((tone, i) => (
              <span
                key={i}
                className="bnmi-trail-dot w-3 h-3 rounded-full"
                style={{ backgroundColor: tone }}
              />
            ))}
          </div>

          <p className="bnmi-font-display text-lg font-medium text-[#F7EFE6]">
            Loading Admin Panel
          </p>
          <p className="bnmi-font-body text-sm text-[#B79E92] mt-1">
            Verifying your session, one shade at a time
          </p>

        </div>

      </div>

    );

  }

  return children;

}