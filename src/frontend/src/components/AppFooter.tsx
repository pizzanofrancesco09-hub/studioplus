import { useRouterState } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill={active ? "oklch(0.57 0.22 264)" : "none"}
      stroke={active ? "oklch(0.57 0.22 264)" : "#9AA8BD"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  );
}

function QuizIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "oklch(0.57 0.22 264)" : "#9AA8BD"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke={active ? "oklch(0.57 0.22 264)" : "#9AA8BD"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export default function AppFooter() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const isHome = pathname === "/";
  const isQuiz = pathname === "/quiz";
  const isProfile = pathname === "/profile";

  const year = new Date().getFullYear();
  const href = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer>
      {/* Navigation Tab Bar */}
      <nav
        className="sticky bottom-0 z-30 w-full"
        style={{
          background: "oklch(0.10 0.025 243)",
          borderTop: "1px solid oklch(0.22 0.04 243)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="mx-auto max-w-[480px] flex items-center justify-around py-2">
          <button
            type="button"
            data-ocid="nav.home_tab"
            aria-label="Home"
            onClick={() => navigate({ to: "/" })}
            className="flex flex-col items-center gap-0.5 px-5 py-2 rounded-xl transition-all duration-200 active:scale-90"
            style={{ minWidth: 64 }}
          >
            <HomeIcon active={isHome} />
            <span
              className="text-[10px] font-medium"
              style={{ color: isHome ? "oklch(0.57 0.22 264)" : "#9AA8BD" }}
            >
              Home
            </span>
          </button>

          <button
            type="button"
            data-ocid="nav.quiz_tab"
            aria-label="Quiz"
            onClick={() => navigate({ to: "/quiz" })}
            className="flex flex-col items-center gap-0.5 px-5 py-2 rounded-xl transition-all duration-200 active:scale-90"
            style={{ minWidth: 64 }}
          >
            <QuizIcon active={isQuiz} />
            <span
              className="text-[10px] font-medium"
              style={{ color: isQuiz ? "oklch(0.57 0.22 264)" : "#9AA8BD" }}
            >
              Quiz
            </span>
          </button>

          <button
            type="button"
            data-ocid="nav.profile_tab"
            aria-label="Profilo"
            onClick={() => navigate({ to: "/profile" })}
            className="flex flex-col items-center gap-0.5 px-5 py-2 rounded-xl transition-all duration-200 active:scale-90"
            style={{ minWidth: 64 }}
          >
            <ProfileIcon active={isProfile} />
            <span
              className="text-[10px] font-medium"
              style={{ color: isProfile ? "oklch(0.57 0.22 264)" : "#9AA8BD" }}
            >
              Profilo
            </span>
          </button>
        </div>
      </nav>

      {/* Branding line */}
      <div
        className="w-full text-center py-3 text-xs"
        style={{
          color: "#9AA8BD",
          background: "oklch(0.10 0.025 243)",
          borderTop: "1px solid oklch(0.18 0.03 243)",
        }}
      >
        © {year}. Creato con ❤️ usando{" "}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white transition-colors"
          style={{ color: "#2D7DFF" }}
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
