import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import PortalHeader from "./PortalHeader";
import PortalSidebar from "./PortalSidebar";

/**
 * Shared application shell rendering the persistent sidebar, header,
 * page workspace (<Outlet />), and footer once across all routes.
 */
export default function AppShell() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true
  );
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (event) => setIsDesktop(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleToggleSidebar = () => {
    if (isDesktop) {
      setDesktopSidebarOpen((prev) => !prev);
    } else {
      setMobileSidebarOpen((prev) => !prev);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-200 text-slate-700">
      <div className="flex flex-1">
        <PortalSidebar
          sidebarOpen={desktopSidebarOpen}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <PortalHeader
            sidebarOpen={isDesktop ? desktopSidebarOpen : mobileSidebarOpen}
            sidebarControlsId={
              isDesktop ? "portal-sidebar" : "portal-sidebar-mobile"
            }
            onToggleSidebar={handleToggleSidebar}
          />

          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
            <Outlet />
          </main>

          <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-600">
            Public Service Commission — PSCIMS • Citizen-Centric Recruitment
            Portal
          </footer>
        </div>
      </div>
    </div>
  );
}
