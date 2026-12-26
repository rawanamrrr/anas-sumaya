import { useEffect, useState } from "react";
import countdownFrame from "@/assets/relief/countdown-frame.webp";
import { CountdownUnit } from "@/sections/Countdown/components/CountdownUnit";
import { WEDDING_DATE } from "@/lib/event";

const getTimeLeft = () => {
  const diff = Math.max(0, WEDDING_DATE - Date.now());
  const seconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
};

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    // Deeper nude than the hero; must match the edges of the frame picture so no seam shows.
    <section className="box-border w-full pb-8 pt-7 md:pb-12 md:pt-10" style={{ backgroundColor: "#d9c0ab" }}>
      <div
        className="relative mx-auto w-full max-w-[900px]"
        style={{ aspectRatio: "1645 / 956", containerType: "inline-size" }}
      >
        <img
          src={countdownFrame}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover"
        />

        <h2
          className="absolute inset-x-0 text-center font-amiri font-normal text-hero-ink"
          style={{ top: "9%", transform: "translateY(-50%)", fontSize: "7.6cqw", lineHeight: 1.2 }}
        >
          العد التنازلي
        </h2>

        <div
          className="absolute grid grid-cols-4"
          style={{ left: "17%", right: "17%", top: "49%", transform: "translateY(-50%)" }}
        >
          <CountdownUnit value={timeLeft.days} label="يوم" />
          <CountdownUnit value={timeLeft.hours} label="ساعة" />
          <CountdownUnit value={timeLeft.minutes} label="دقيقة" />
          <CountdownUnit value={timeLeft.seconds} label="ثانية" />
        </div>

        <p
          className="absolute inset-x-0 text-center font-ruqaa text-hero-ink"
          style={{ top: "89.5%", transform: "translateY(-50%)", fontSize: "7.6cqw", lineHeight: 1.2 }}
        >
          نراكم قريبًا
        </p>
      </div>
    </section>
  );
};
