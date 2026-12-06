import { useState } from "react";
import {
  AlertCircle,
  Award,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileSearch,
  Film,
  GraduationCap,
  Mail,
  Phone,
  Video,
} from "lucide-react";
import { Link } from "react-router";

const PUIO_URL = "https://pscims.publicservice.go.ke/puio/";

const PRIMARY_ACTIONS = [
  {
    label: "Internship Opportunities",
    description: "View open PSIP / internship placements",
    to: "/login",
    icon: GraduationCap,
  },
  {
    label: "Advertised Jobs",
    description: "Browse active public service vacancies",
    to: "/login",
    icon: Briefcase,
  },
  {
    label: "Status of Your Application(s)",
    description: "Check progress on submitted applications",
    to: "/login",
    icon: FileSearch,
  },
  {
    label: "Status of Advertised Posts",
    description: "Track recruitment stages for listed adverts",
    href: "#advert-status",
    icon: ClipboardList,
  },
];

const SECONDARY_LINKS = [
  {
    label: "Public Universities and Independent Offices Jobs",
    href: PUIO_URL,
    external: true,
    icon: Building2,
  },
  {
    label: "Online Video Interviews Instructions",
    href: "#video-interviews",
    icon: Video,
  },
  {
    label: "PSIP Documentary",
    href: "#psip-doc",
    icon: Film,
  },
  {
    label: "Public Service Emerging Leaders Fellowship Programme",
    href: "#fellowship",
    icon: Award,
  },
];

const GUIDING_STEPS = [
  {
    id: 1,
    content: (
      <>
        First-time users register using their{" "}
        <strong className="font-semibold text-slate-900">
          ID / Passport Number, Surname, current Email address, and password
        </strong>
        .
      </>
    ),
  },
  {
    id: 2,
    content: (
      <>
        Log in with your registered{" "}
        <strong className="font-semibold text-slate-900">
          ID / Passport Number and password
        </strong>{" "}
        to apply for open jobs or internships.
      </>
    ),
  },
  {
    id: 3,
    content: (
      <>
        Ensure personal details, academic and professional qualifications,
        experience, professional bodies, and referees are complete before
        submitting—
        <strong className="font-semibold text-slate-900">
          incomplete applications will not be considered
        </strong>
        .
      </>
    ),
  },
  {
    id: 4,
    content: (
      <>
        Print or save a copy of your{" "}
        <strong className="font-semibold text-slate-900">
          Feedback Report (application summary)
        </strong>{" "}
        from the Report tab or Application Summary link after applying.
      </>
    ),
  },
  {
    id: 5,
    content: (
      <>
        You may{" "}
        <strong className="font-semibold text-slate-900">
          review or amend submitted applications
        </strong>{" "}
        before the Advert Closure Date.
      </>
    ),
  },
];

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2";

export default function RedesignedPortalView() {
  const [stepsExpanded, setStepsExpanded] = useState(true);

  return (
    <div className="space-y-6">
      {/* Core Recruitment Services — Aligned Two-Line Title Baseline */}
      <section aria-labelledby="core-services-heading">
        <h2
          id="core-services-heading"
          className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3"
        >
          Core Recruitment Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PRIMARY_ACTIONS.map((item) => {
            const Icon = item.icon;
            const cardClasses = `bg-white rounded-xl border border-slate-200 hover:border-emerald-700 shadow-sm p-4 transition flex flex-col ${focusRing}`;
            const inner = (
              <>
                <div className="flex items-start gap-2.5 min-h-[2.75rem]">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-emerald-800 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                    {item.label}
                  </h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed mt-2">
                  {item.description}
                </p>
              </>
            );

            return item.to ? (
              <Link key={item.label} to={item.to} className={cardClasses}>
                {inner}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className={cardClasses}>
                {inner}
              </a>
            );
          })}
        </div>
      </section>

      {/* Specialised Portals & Applicant Resources */}
      <section
        aria-labelledby="other-portals-heading"
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5"
      >
        <h2
          id="other-portals-heading"
          className="text-sm font-bold text-slate-900 mb-3"
        >
          Specialised Portals &amp; Applicant Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SECONDARY_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`group flex items-center gap-3 p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-emerald-50/50 hover:border-emerald-700/60 text-sm text-slate-700 hover:text-slate-900 transition ${focusRing}`}
              >
                <span className="w-8 h-8 rounded-md bg-slate-100 group-hover:bg-emerald-100/70 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                </span>
                <span className="leading-snug font-medium">{link.label}</span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Quick Guiding Steps */}
      <section
        aria-labelledby="guiding-steps-heading"
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="guiding-steps-heading"
            className="text-base font-bold text-slate-900"
          >
            Quick Guiding Steps
          </h2>
          <button
            type="button"
            aria-expanded={stepsExpanded}
            aria-controls="guiding-steps-list"
            onClick={() => setStepsExpanded((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer ${focusRing}`}
          >
            <span>{stepsExpanded ? "Collapse" : "Expand"}</span>
            {stepsExpanded ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {stepsExpanded && (
          <ol id="guiding-steps-list" className="mt-3 max-w-prose">
            {GUIDING_STEPS.map((step) => (
              <li
                key={step.id}
                className="flex items-start gap-3 py-2 text-[15px] leading-relaxed text-slate-700 max-w-prose"
              >
                <span
                  aria-hidden="true"
                  className="h-6 w-6 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5"
                >
                  {step.id}
                </span>
                <div className="flex-1">{step.content}</div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Statutory Disclaimer & Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section
          aria-labelledby="disclaimer-heading"
          className="bg-amber-50 rounded-xl border border-amber-200 shadow-sm p-4 sm:p-5"
        >
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-1.5">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <h2 id="disclaimer-heading">Disclaimer</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-[75ch]">
            i) Section 100(4) of the Public Service Commission Act 2017
            provides that a person who gives false or misleading
            information to the Commission is, on conviction, liable to a
            fine not exceeding Kshs. 200,000 or to imprisonment for a term
            not exceeding two years or to both such fine and imprisonment.
          </p>
        </section>

        <section
          aria-labelledby="inquiries-heading"
          className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5"
        >
          <h2
            id="inquiries-heading"
            className="text-sm font-bold text-slate-900 mb-2"
          >
            Inquiries
          </h2>
          <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Email:{" "}
                <a
                  href="mailto:contactcentre@publicservice.go.ke"
                  className={`font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-900 rounded ${focusRing}`}
                >
                  contactcentre@publicservice.go.ke
                </a>{" "}
                — please include your ID / Passport Number and full name.
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Landline:{" "}
                <a
                  href="tel:+254202223901"
                  className={`font-semibold text-emerald-800 hover:underline rounded ${focusRing}`}
                >
                  +254 20 2223901
                </a>
                ,{" "}
                <a
                  href="tel:+254202227471"
                  className={`font-semibold text-emerald-800 hover:underline rounded ${focusRing}`}
                >
                  +254 20 2227471
                </a>{" "}
                • Call Centre:{" "}
                <a
                  href="tel:+254204865000"
                  className={`font-semibold text-emerald-800 hover:underline rounded ${focusRing}`}
                >
                  020 4865000
                </a>
              </span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
