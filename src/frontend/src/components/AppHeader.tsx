import { BookOpen, Search } from "lucide-react";
import { useState } from "react";

interface AppHeaderProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

export default function AppHeader({
  searchValue = "",
  onSearchChange,
  showSearch = true,
}: AppHeaderProps) {
  const [focused, setFocused] = useState(false);

  return (
    <header
      className="sticky top-0 z-30 w-full"
      style={{
        background: "oklch(0.10 0.025 243)",
        borderBottom: "1px solid oklch(0.22 0.04 243)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="mx-auto max-w-[480px] px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="flex items-center justify-center rounded-xl"
            style={{
              width: 36,
              height: 36,
              background:
                "linear-gradient(135deg, oklch(0.57 0.22 264), oklch(0.45 0.18 264))",
            }}
          >
            <BookOpen size={18} className="text-white" />
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{ color: "#EAF1FF" }}
          >
            StudioPlus
          </span>
        </div>

        {showSearch && (
          <div
            className="relative flex items-center"
            style={{
              background: focused
                ? "oklch(0.18 0.04 243)"
                : "oklch(0.15 0.035 243)",
              border: `1px solid ${focused ? "oklch(0.57 0.22 264)" : "oklch(0.22 0.04 243)"}`,
              borderRadius: 10,
              transition: "border-color 0.15s ease, background 0.15s ease",
            }}
          >
            <Search
              size={15}
              className="absolute left-3"
              style={{ color: "#9AA8BD" }}
            />
            <input
              data-ocid="home.search_input"
              type="text"
              placeholder="Cerca materie o argomenti..."
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full bg-transparent pl-9 pr-3 py-2.5 text-sm outline-none"
              style={{ color: "#EAF1FF", fontSize: 14 }}
            />
          </div>
        )}
      </div>
    </header>
  );
}
