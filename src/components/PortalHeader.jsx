import { Menu } from "lucide-react";
import { Link, useLocation } from "react-router";
import kenyaCoatOfArms from "../assets/brand/kenya-coat-of-arms.png";
import pscLogo from "../assets/brand/psc-logo.webp";

/**
 * Shared portal header in deep emerald green with gold bottom accent border,
 * Coat of Arms & PSC circular seal, sidebar toggle, and Login/Register CTAs.
 */
export default function PortalHeader({
  sidebarOpen,
  sidebarControlsId,
  onToggleSidebar,
}) {
  const { pathname } = useLocation();
  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";

  const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-800";

  return (
    <header className="bg-emerald-800 text-white border-b-4 border-amber-400 shadow-sm px-5 sm:px-7 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-expanded={sidebarOpen}
          aria-controls={sidebarControlsId}
          aria-label="Toggle navigation sidebar"
          className={`p-2.5 rounded-lg border border-white/35 bg-white/10 text-white hover:bg-white/20 transition cursor-pointer shrink-0 ${focusRing}`}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        <Link
          to="/"
          className={`flex items-center gap-4 min-w-0 rounded-xl group ${focusRing}`}
        >
          <div className="min-h-18 px-3.5 py-2 rounded-xl bg-white border border-white/90 shadow-xs flex items-center gap-3.5 shrink-0">
            <img
              src={kenyaCoatOfArms}
              alt="Coat of Arms of the Republic of Kenya"
              className="h-12 sm:h-14 w-auto object-contain shrink-0"
            />
            <div className="h-10 sm:h-11 w-px bg-slate-200" aria-hidden="true" />
            <img
              src={pscLogo}
              alt="Public Service Commission Circular Seal"
              className="h-12 sm:h-14 w-12 sm:w-14 object-contain shrink-0 rounded-full"
            />
          </div>

          <div className="min-w-0">
            <span className="block text-xl sm:text-[1.65rem] font-bold tracking-tight text-white leading-tight group-hover:text-emerald-50 transition-colors">
              PUBLIC SERVICE COMMISSION
            </span>
            <span className="block text-xs sm:text-sm font-medium text-emerald-100 mt-0.5">
              A Citizen Centric Public Service
            </span>
          </div>
        </Link>
      </div>

      {/* Primary (Login) vs Secondary (Register) CTA */}
      <div className="flex items-center justify-end gap-3 shrink-0">
        {isLoginPage ? (
          <button
            type="button"
            disabled
            aria-current="page"
            className="px-4.5 py-2.5 rounded-lg bg-white/75 text-emerald-900 text-xs sm:text-sm font-semibold shadow-2xs opacity-65 cursor-not-allowed"
          >
            Login
          </button>
        ) : (
          <Link
            to="/login"
            className={`px-4.5 py-2.5 rounded-lg bg-white hover:bg-emerald-50 text-emerald-900 text-xs sm:text-sm font-semibold shadow-2xs transition ${focusRing}`}
          >
            Login
          </Link>
        )}

        {isRegisterPage ? (
          <button
            type="button"
            disabled
            aria-current="page"
            className="px-4.5 py-2.5 rounded-lg border border-white/50 text-white text-xs sm:text-sm font-semibold opacity-65 cursor-not-allowed"
          >
            Register
          </button>
        ) : (
          <Link
            to="/register"
            className={`px-4.5 py-2.5 rounded-lg border border-white/70 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition ${focusRing}`}
          >
            Register
          </Link>
        )}
      </div>
    </header>
  );
}
