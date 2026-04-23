import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import {
  useGetUserProfile,
  useGetUserStats,
  useUpdateUserProfile,
} from "../hooks/useQueries";

// ─── Preset Icons ─────────────────────────────────────────────────────────────

const PRESET_ICONS = [
  { id: "books", emoji: "📚" },
  { id: "book", emoji: "📖" },
  { id: "pencil", emoji: "✏️" },
  { id: "graduation", emoji: "🎓" },
  { id: "science", emoji: "🔬" },
  { id: "ruler", emoji: "📐" },
  { id: "pen", emoji: "🖊️" },
  { id: "notepad", emoji: "📝" },
  { id: "trophy", emoji: "🏆" },
  { id: "bulb", emoji: "💡" },
  { id: "measure", emoji: "📏" },
  { id: "notebook", emoji: "🗒️" },
];

// ─── Avatar display ───────────────────────────────────────────────────────────

function ProfileAvatar({
  photoId,
  size = 80,
}: {
  photoId: string;
  size?: number;
}) {
  const isDataUrl = photoId.startsWith("data:");
  const preset = PRESET_ICONS.find((p) => p.id === photoId);

  return (
    <div
      className="rounded-full flex items-center justify-center overflow-hidden shrink-0"
      style={{
        width: size,
        height: size,
        background: isDataUrl
          ? "transparent"
          : "linear-gradient(135deg, oklch(0.18 0.06 264), oklch(0.14 0.04 243))",
        border: "2.5px solid oklch(0.57 0.22 264)",
        boxShadow: "0 0 20px oklch(0.57 0.22 264 / 0.25)",
      }}
    >
      {isDataUrl ? (
        <img
          src={photoId}
          alt="Foto profilo"
          className="w-full h-full object-cover"
        />
      ) : (
        <span style={{ fontSize: size * 0.45, lineHeight: 1 }}>
          {preset?.emoji ?? "👤"}
        </span>
      )}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  emoji,
  loading,
}: {
  label: string;
  value: number | null;
  emoji: string;
  loading: boolean;
}) {
  return (
    <div
      className="flex-1 rounded-2xl p-4 flex flex-col items-center gap-2"
      style={{
        background: "oklch(0.14 0.04 264)",
        border: "1px solid oklch(0.22 0.06 264)",
      }}
    >
      <span className="text-2xl" aria-hidden="true">
        {emoji}
      </span>
      {loading ? (
        <Skeleton
          className="h-7 w-12 rounded-lg"
          style={{ background: "oklch(0.20 0.05 243)" }}
        />
      ) : (
        <span
          className="text-2xl font-bold tabular-nums"
          style={{ color: "#EAF1FF" }}
        >
          {value ?? 0}
        </span>
      )}
      <span
        className="text-[11px] text-center leading-tight"
        style={{ color: "#9AA8BD" }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { data: profile, isLoading: loadingProfile } = useGetUserProfile();
  const { data: stats, isLoading: loadingStats } = useGetUserStats();
  const updateProfile = useUpdateUserProfile();

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [nickname, setNickname] = useState("");
  const [photoId, setPhotoId] = useState("books");
  const [photoTab, setPhotoTab] = useState<"preset" | "gallery">("preset");
  const [dirty, setDirty] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Populate form once profile loads
  useEffect(() => {
    if (profile && !dirty) {
      setName(profile.name ?? "");
      setSurname(profile.surname ?? "");
      setNickname(profile.nickname ?? "");
      setPhotoId(profile.photoId || "books");
    }
  }, [profile, dirty]);

  function handleChange(setter: React.Dispatch<React.SetStateAction<string>>) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value);
      setDirty(true);
    };
  }

  function handleSelectPreset(id: string) {
    setPhotoId(id);
    setDirty(true);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") {
        setPhotoId(result);
        setDirty(true);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSave() {
    try {
      await updateProfile.mutateAsync({ name, surname, nickname, photoId });
      setDirty(false);
      toast.success("Profilo salvato!");
    } catch {
      toast.error("Errore nel salvataggio. Riprova.");
    }
  }

  const displayName =
    name || surname ? `${name} ${surname}`.trim() : "Il tuo profilo";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <AppHeader showSearch={false} />

      <main className="flex-1 mx-auto w-full max-w-[480px] px-4 pb-6 pt-5">
        {/* Page title */}
        <h1 className="text-xl font-bold mb-5" style={{ color: "#EAF1FF" }}>
          Profilo
        </h1>

        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="flex flex-col items-center gap-3 mb-6"
        >
          {loadingProfile ? (
            <Skeleton
              className="rounded-full"
              style={{
                width: 80,
                height: 80,
                background: "oklch(0.14 0.03 243)",
              }}
            />
          ) : (
            <ProfileAvatar photoId={photoId} size={80} />
          )}
          {loadingProfile ? (
            <Skeleton
              className="h-5 w-36 rounded-lg"
              style={{ background: "oklch(0.14 0.03 243)" }}
            />
          ) : (
            <div className="text-center">
              <p
                className="font-semibold text-base"
                style={{ color: "#EAF1FF" }}
              >
                {displayName}
              </p>
              {nickname ? (
                <p className="text-sm mt-0.5" style={{ color: "#9AA8BD" }}>
                  @{nickname}
                </p>
              ) : null}
            </div>
          )}
        </motion.div>

        {/* Edit form */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.06 }}
          className="rounded-2xl p-4 mb-4"
          style={{
            background: "oklch(0.13 0.03 243)",
            border: "1px solid oklch(0.22 0.04 243)",
          }}
        >
          <h2
            className="text-sm font-semibold mb-4"
            style={{ color: "#EAF1FF" }}
          >
            Modifica profilo
          </h2>

          <div className="flex flex-col gap-3">
            {/* Nome */}
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-medium mb-1.5"
                style={{ color: "#9AA8BD" }}
              >
                Nome
              </label>
              <input
                id="profile-name"
                data-ocid="profile.name_input"
                type="text"
                value={name}
                onChange={handleChange(setName)}
                placeholder="Il tuo nome"
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none transition-all"
                style={{
                  background: "oklch(0.17 0.035 243)",
                  border: "1px solid oklch(0.24 0.05 243)",
                  color: "#EAF1FF",
                }}
              />
            </div>

            {/* Cognome */}
            <div>
              <label
                htmlFor="profile-surname"
                className="block text-xs font-medium mb-1.5"
                style={{ color: "#9AA8BD" }}
              >
                Cognome
              </label>
              <input
                id="profile-surname"
                data-ocid="profile.surname_input"
                type="text"
                value={surname}
                onChange={handleChange(setSurname)}
                placeholder="Il tuo cognome"
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none transition-all"
                style={{
                  background: "oklch(0.17 0.035 243)",
                  border: "1px solid oklch(0.24 0.05 243)",
                  color: "#EAF1FF",
                }}
              />
            </div>

            {/* Nickname */}
            <div>
              <label
                htmlFor="profile-nickname"
                className="block text-xs font-medium mb-1.5"
                style={{ color: "#9AA8BD" }}
              >
                Nickname{" "}
                <span style={{ color: "oklch(0.45 0.05 243)" }}>
                  (opzionale)
                </span>
              </label>
              <input
                id="profile-nickname"
                data-ocid="profile.nickname_input"
                type="text"
                value={nickname}
                onChange={handleChange(setNickname)}
                placeholder="Il tuo nickname"
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none transition-all"
                style={{
                  background: "oklch(0.17 0.035 243)",
                  border: "1px solid oklch(0.24 0.05 243)",
                  color: "#EAF1FF",
                }}
              />
            </div>

            {/* Save button */}
            <button
              type="button"
              data-ocid="profile.save_button"
              onClick={handleSave}
              disabled={updateProfile.isPending}
              className="w-full rounded-xl py-3 text-sm font-semibold transition-all active:scale-[0.97] disabled:opacity-60"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.57 0.22 264), oklch(0.45 0.18 264))",
                color: "#EAF1FF",
                border: "none",
                marginTop: 4,
              }}
            >
              {updateProfile.isPending ? "Salvataggio..." : "Salva modifiche"}
            </button>
          </div>
        </motion.section>

        {/* Photo picker */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.12 }}
          className="rounded-2xl p-4 mb-4"
          style={{
            background: "oklch(0.13 0.03 243)",
            border: "1px solid oklch(0.22 0.04 243)",
          }}
        >
          <h2
            className="text-sm font-semibold mb-3"
            style={{ color: "#EAF1FF" }}
          >
            Foto profilo
          </h2>

          {/* Tabs */}
          <div
            className="flex rounded-xl mb-4 p-1"
            style={{ background: "oklch(0.10 0.025 243)" }}
          >
            <button
              type="button"
              data-ocid="profile.tab_preset"
              onClick={() => setPhotoTab("preset")}
              className="flex-1 rounded-lg py-2 text-xs font-medium transition-all"
              style={{
                background:
                  photoTab === "preset"
                    ? "oklch(0.57 0.22 264)"
                    : "transparent",
                color: photoTab === "preset" ? "#EAF1FF" : "#9AA8BD",
              }}
            >
              Icone Scuola
            </button>
            <button
              type="button"
              data-ocid="profile.tab_gallery"
              onClick={() => setPhotoTab("gallery")}
              className="flex-1 rounded-lg py-2 text-xs font-medium transition-all"
              style={{
                background:
                  photoTab === "gallery"
                    ? "oklch(0.57 0.22 264)"
                    : "transparent",
                color: photoTab === "gallery" ? "#EAF1FF" : "#9AA8BD",
              }}
            >
              Dalla Galleria
            </button>
          </div>

          {photoTab === "preset" ? (
            <div
              data-ocid="profile.preset_icons_grid"
              className="grid grid-cols-4 gap-2"
            >
              {PRESET_ICONS.map((icon) => {
                const isSelected = photoId === icon.id;
                return (
                  <button
                    key={icon.id}
                    type="button"
                    data-ocid={`profile.preset_icon_${icon.id}`}
                    onClick={() => handleSelectPreset(icon.id)}
                    className="aspect-square rounded-xl flex items-center justify-center text-2xl transition-all active:scale-90"
                    style={{
                      background: isSelected
                        ? "oklch(0.57 0.22 264)"
                        : "oklch(0.16 0.04 264)",
                      border: isSelected
                        ? "2px solid oklch(0.72 0.20 264)"
                        : "1.5px solid oklch(0.22 0.06 264)",
                      boxShadow: isSelected
                        ? "0 0 12px oklch(0.57 0.22 264 / 0.4)"
                        : "none",
                    }}
                    aria-label={icon.emoji}
                    aria-pressed={isSelected}
                  >
                    {icon.emoji}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              {photoId.startsWith("data:") && (
                <div className="flex flex-col items-center gap-2">
                  <ProfileAvatar photoId={photoId} size={72} />
                  <span className="text-xs" style={{ color: "#9AA8BD" }}>
                    Foto attuale
                  </span>
                </div>
              )}
              <button
                type="button"
                data-ocid="profile.upload_photo_button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-xl py-3 text-sm font-medium transition-all active:scale-[0.97]"
                style={{
                  background: "oklch(0.16 0.04 264)",
                  border: "1.5px dashed oklch(0.35 0.10 264)",
                  color: "#9AA8BD",
                }}
              >
                📁 Scegli dalla galleria
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
                data-ocid="profile.file_input"
              />
            </div>
          )}
        </motion.section>

        {/* Stats section */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.18 }}
        >
          <h2
            className="text-sm font-semibold mb-3"
            style={{ color: "#EAF1FF" }}
          >
            Le tue statistiche
          </h2>
          <div data-ocid="profile.stats_section" className="flex gap-3">
            <StatCard
              label="Argomenti Studiati"
              value={stats ? Number(stats.topicsRead) : null}
              emoji="📚"
              loading={loadingStats}
            />
            <StatCard
              label="Quiz Completati"
              value={stats ? Number(stats.quizzesDone) : null}
              emoji="🧠"
              loading={loadingStats}
            />
          </div>
        </motion.section>
      </main>

      <AppFooter />
    </div>
  );
}
