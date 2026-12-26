import { useEffect } from "react";
import { preloadMusic, toggleMusic, useMusic } from "@/lib/music";

export const MusicButton = () => {
  const { playing, visible } = useMusic();

  useEffect(() => {
    preloadMusic();
  }, []);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
      aria-pressed={playing}
      tabIndex={visible ? 0 : -1}
      className="group fixed z-[60] flex h-12 w-12 items-center justify-center rounded-full text-espresso backdrop-blur-md transition-[opacity,transform] duration-500 hover:scale-105 active:scale-95"
      style={{
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "max(16px, env(safe-area-inset-bottom))",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        WebkitTapHighlightColor: "transparent",
        background: "linear-gradient(145deg, rgba(255,255,255,0.96), rgba(246,238,229,0.92))",
        boxShadow:
          "0 0 0 1px rgba(191,160,122,0.45), inset 0 0 0 3px rgba(255,255,255,0.95), inset 0 0 0 4px rgba(191,160,122,0.22), 0 10px 26px -10px rgba(96,70,48,0.38)",
      }}
    >
      {playing && (
        <span
          aria-hidden="true"
          className="music-pulse pointer-events-none absolute inset-0 rounded-full"
          style={{ boxShadow: "0 0 0 1.5px rgba(191,160,122,0.5)" }}
        />
      )}

      <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="relative transition-opacity duration-300"
        style={{ opacity: playing ? 1 : 0.72 }}
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" fill="currentColor" fillOpacity="0.12" />
        <circle cx="18" cy="16" r="3" fill="currentColor" fillOpacity="0.12" />
        {!playing && (
          <>
            <path d="M4 4 20 20" stroke="#faf7f2" strokeWidth="4" />
            <path d="M4 4 20 20" />
          </>
        )}
      </svg>
    </button>
  );
};
