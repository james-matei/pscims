import { useEffect } from "react";
import { Briefcase, Building2, LogIn, UserPlus, X } from "lucide-react";
import { Link, NavLink } from "react-router";

const PUIO_URL = "https://pscims.publicservice.go.ke/puio/";

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900";

function SidebarContent({ onCloseMobile, isMobile = false }) {
  const navItemClass = ({ isActive }) =>
    `group flex items-center gap-3 px-3 py-2 rounded-lg transition ${focusRing} ${
      isActive
        ? "border-l-4 border-amber-400 bg-white text-emerald-900 font-medium shadow-2xs"
        : "border-l-4 border-transparent text-emerald-50 hover:bg-white/10 hover:border-amber-400/70 hover:text-white"
    }`;

  const handleItemClick = () => {
    if (isMobile) onCloseMobile();
  };

  return (
    <div className="flex flex-col justify-between h-full w-full">
      <div className="px-3.5 py-5">
        <div className="flex items-center justify-between md:hidden pb-3 mb-4 border-b border-white/25">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">
            PSCIMS Menu
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation sidebar"
            className={`p-1.5 rounded-lg text-emerald-100 hover:bg-white/10 hover:text-white cursor-pointer ${focusRing}`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* ACCOUNT */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100 px-3 mb-2">
            ACCOUNT
          </p>
          <ul className="space-y-1 text-sm">
            <li>
              <NavLink
                to="/register"
                onClick={handleItemClick}
                className={navItemClass}
              >
                {({ isActive }) => (
                  <>
                    <UserPlus
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-emerald-800"
                          : "text-amber-300 group-hover:text-amber-200"
                      }`}
                    />
                    <span className="leading-snug">Register / Sign Up</span>
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/login"
                onClick={handleItemClick}
                className={navItemClass}
              >
                {({ isActive }) => (
                  <>
                    <LogIn
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-emerald-800"
                          : "text-amber-300 group-hover:text-amber-200"
                      }`}
                    />
                    <span className="leading-snug">Login</span>
                  </>
                )}
              </NavLink>
            </li>
          </ul>
        </div>

        {/* RECRUITMENT */}
        <div className="mt-5 pt-5 border-t border-white/25">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100 px-3 mb-2">
            RECRUITMENT
          </p>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                to="/login"
                onClick={handleItemClick}
                className={`group flex items-center gap-3 px-3 py-2 rounded-lg border-l-4 border-transparent text-emerald-50 hover:bg-white/10 hover:border-amber-400/70 hover:text-white transition ${focusRing}`}
              >
                <Briefcase
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0 text-amber-300 group-hover:text-amber-200 transition-colors"
                />
                <span className="leading-snug">Apply for Jobs / Internship</span>
              </Link>
            </li>
            <li>
              <a
                href={PUIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleItemClick}
                className={`group flex items-center gap-3 px-3 py-2 rounded-lg border-l-4 border-transparent text-emerald-50 hover:bg-white/10 hover:border-amber-400/70 hover:text-white transition ${focusRing}`}
              >
                <Building2
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0 text-amber-300 group-hover:text-amber-200 transition-colors"
                />
                <span className="leading-snug">
                  Public Universities &amp; Independent Offices
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-white/25 bg-emerald-950/35 text-xs font-medium text-emerald-100">
        PSCIMS Applicant Portal
      </div>
    </div>
  );
}

/**
 * Responsive navigation sidebar in deep PSC emerald green: collapsible rail
 * on md+ screens and accessible slide-over drawer below md.
 */
export default function PortalSidebar({
  sidebarOpen,
  mobileOpen,
  onCloseMobile,
}) {
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCloseMobile();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      {sidebarOpen && (
        <aside
          id="portal-sidebar"
          aria-label="Portal Navigation"
          className="hidden md:flex md:sticky md:top-0 md:h-screen w-60 shrink-0 bg-emerald-900 text-white border-r border-emerald-950/40 flex-col"
        >
          <SidebarContent onCloseMobile={onCloseMobile} />
        </aside>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside
            id="portal-sidebar-mobile"
            aria-label="Portal Navigation"
            className="relative z-10 w-60 max-w-[82vw] bg-emerald-900 text-white border-r border-emerald-950/40 shadow-xl flex flex-col"
          >
            <SidebarContent onCloseMobile={onCloseMobile} isMobile />
          </aside>
        </div>
      )}
    </>
  );
}
