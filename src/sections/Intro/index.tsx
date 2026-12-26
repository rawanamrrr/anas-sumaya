import { useEffect, useRef, useState } from "react";
import envelopeVideo from "@/assets/intro-envelope.mp4";
import revealVideo from "@/assets/intro-reveal.mp4";
import introPoster from "@/assets/intro-poster.jpg";
import { alphaPainter } from "@/lib/alphaVideo";
import { playMusic, showMusicButton } from "@/lib/music";

type Phase = "idle" | "envelope" | "bridge" | "done";

const FADE_MS = 800;
const HANDOVER_MS = 120;

// Second clip: the bow comes undone and the cloth parts. Wherever it has parted the clip is see-through,
// so what appears behind it is the real hero, at its real size on this screen; nothing is swapped at the end.

export const Intro = () => {
  const [phase, setPhase] = useState<Phase>("idle");
  const [bridgeLive, setBridgeLive] = useState(false);
  const [backdropGone, setBackdropGone] = useState(false);
  const [gone, setGone] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  const envelopeRef = useRef<HTMLVideoElement>(null);
  const bridgeRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef<Phase>("idle");
  const watchdog = useRef<number>();

  const go = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    if (gone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [gone]);

  const finish = () => {
    if (phaseRef.current === "done") return;
    window.clearTimeout(watchdog.current);
    go("done");
    window.scrollTo(0, 0);
    showMusicButton();
    window.setTimeout(() => setGone(true), FADE_MS + 100);
  };

  useEffect(() => () => window.clearTimeout(watchdog.current), []);

  useEffect(() => {
    if (gone) showMusicButton();
  }, [gone]);

  const start = () => {
    if (phase !== "idle") return;
    const envelope = envelopeRef.current;
    if (!envelope) return finish();

    go("envelope");
    playMusic();
    envelope.play().catch(finish);
  };

  const playBridge = () => {
    const bridge = bridgeRef.current;
    const canvas = canvasRef.current;
    const paint = bridge && canvas && alphaPainter(bridge, canvas);
    if (!paint) return finish();
    go("bridge");
    bridge.currentTime = 0;
    bridge.play().catch(finish);

    let shown = false;
    const draw = () => {
      if (phaseRef.current !== "bridge") return;
      if (!bridge.paused && paint() && !shown) {
        shown = true;
        setBridgeLive(true);
        // the closed envelope behind the cloth has to be gone before the cloth starts to part
        window.setTimeout(() => setBackdropGone(true), HANDOVER_MS + 150);
      }
      if ("requestVideoFrameCallback" in bridge) bridge.requestVideoFrameCallback(draw);
      else window.requestAnimationFrame(draw);
    };
    draw();

    const length = Number.isFinite(bridge.duration) ? bridge.duration : 8;
    watchdog.current = window.setTimeout(finish, (length + 8) * 1000);
  };

  if (gone) return null;

  return (
    <div
      role="button"
      tabIndex={phase === "idle" ? 0 : -1}
      aria-label="افتح الدعوة"
      onClick={start}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          start();
        }
      }}
      className={`fixed inset-0 z-50 overflow-hidden outline-none ${backdropGone ? "" : "bg-silk"}`}
      style={{
        WebkitTapHighlightColor: "transparent",
        cursor: phase === "idle" ? "pointer" : "default",
        opacity: phase === "done" ? 0 : 1,
        pointerEvents: phase === "done" ? "none" : "auto",
        transition: `opacity ${FADE_MS}ms ease-in-out`,
      }}
    >
      <img
        src={introPoster}
        alt=""
        draggable={false}
        className={`absolute inset-0 h-full w-full select-none object-cover ${backdropGone ? "invisible" : ""}`}
      />

      <video
        ref={envelopeRef}
        src={`${envelopeVideo}#t=0.001`}
        preload="auto"
        muted
        playsInline
        onEnded={playBridge}
        onError={finish}
        className={`absolute inset-0 h-full w-full select-none object-cover ${backdropGone ? "invisible" : ""}`}
      />

      <video
        ref={bridgeRef}
        src={revealVideo}
        preload="auto"
        muted
        playsInline
        aria-hidden="true"
        onEnded={finish}
        onError={finish}
        onPause={(e) => {
          const v = e.currentTarget;
          if (phaseRef.current === "bridge" && !v.ended) v.play().catch(() => undefined);
        }}
        className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full select-none object-cover"
        style={{
          opacity: bridgeLive ? 1 : 0,
          transition: `opacity ${HANDOVER_MS}ms linear`,
        }}
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center transition-opacity duration-300"
        style={{ opacity: phase === "idle" ? 1 : 0 }}
      >
        <span className="border border-champagne/60 bg-ivory/85 px-7 py-2.5 font-messiri text-[16px] font-medium text-espresso shadow-card backdrop-blur-sm md:text-[18px]">
          اضغط لفتح الدعوة
        </span>
      </div>
    </div>
  );
};
