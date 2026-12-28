import type { ReactNode } from "react";
import gate from "@/assets/hero/gate.webp";
import flowersTL from "@/assets/hero/tl.webp";
import flowersTR from "@/assets/hero/tr.webp";
import flowersML from "@/assets/hero/ml.webp";
import flowersMR from "@/assets/hero/mr.webp";
import flowersBL from "@/assets/hero/bl.webp";
import flowersBR from "@/assets/hero/br.webp";
import { Chandelier } from "@/sections/Hero/Chandelier";
import { BRIDE, DATE_TEXT, GROOM } from "@/lib/event";

// `left` / `right` are physical sides here: the relief pictures are not mirrored for Arabic.
const Flowers = ({ src, width, className }: { src: string; width: number; className: string }) => (
  <img
    src={src}
    alt=""
    draggable={false}
    className={`pointer-events-none absolute max-w-none select-none ${className}`}
    style={{ width: `calc(${width} * var(--flower))` }}
  />
);

// The whole card is sized in `--u` (see .hero-fit), so it always fills exactly one phone screen.
const u = (n: number) => `calc(${n} * var(--u))`;
const text = (size: number, line: number) => ({ fontSize: u(size), lineHeight: u(line) });

// Dates and times use the Amiri numerals: in El Messiri the ٧ looks like a Latin "U".
const Num = ({ children }: { children: ReactNode }) => (
  <span className="whitespace-nowrap font-amiri text-[1.18em] font-normal leading-none">{children}</span>
);

const Host = ({ children }: { children: string }) => (
  <p>
    <span className="block font-messiri text-hero-soft" style={text(13, 17)}>السيدة</span>
    <span className="block whitespace-nowrap">{children}</span>
  </p>
);

const Person = ({ relation, first, family }: { relation: string; first: string; family: string }) => (
  <span className="block">
    <span className="block font-messiri text-hero-soft" style={text(13, 17)}>{relation} </span>
    <span className="block" style={text(45, 54)}>{first} </span>
    <span className="block" style={text(22, 29)}>{family} </span>
  </span>
);

const Line = ({ children }: { children: string }) => (
  <p style={text(14.6, 23)}>{children}</p>
);

const Detail = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <div className="flex flex-col items-center">
    <svg
      viewBox="0 0 24 24"
      className="text-hero-gold"
      style={{ width: u(19), height: u(19), marginBottom: u(1) }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
    {children}
  </div>
);

export const Hero = () => (
  <section className="hero-plaster hero-fit relative flex flex-col overflow-hidden text-center font-messiri text-hero-ink">
    <Flowers src={flowersTL} width={82.6} className="left-0 top-0" />
    <Flowers src={flowersTR} width={80.8} className="right-0 top-0" />
    <Flowers src={flowersML} width={64.6} className="left-0 top-[34.6%]" />
    <Flowers src={flowersMR} width={75.4} className="right-0 top-[34.6%]" />
    <Flowers src={flowersBL} width={64.6} className="bottom-0 left-0" />
    <Flowers src={flowersBR} width={65.5} className="bottom-0 right-0" />

    <div className="relative mx-auto shrink-0" style={{ width: u(186.7) }}>
      <Chandelier />
    </div>

    <div className="relative mx-auto flex grow flex-col items-center justify-between" style={{ width: u(318) }}>
      <p className="whitespace-nowrap font-amiri" style={text(18.8, 33)}>
        بارَكَ اللهُ لَهُما وبارَكَ عَلَيهِما وجَمَعَ بَينَهُما في خَير
      </p>

      <Line>تـــتـــشـــرف</Line>

      <div className="grid grid-cols-[1fr_auto_1fr] items-end font-amiri" style={{ ...text(16.4, 24), width: u(236) }}>
        <Host>سلم الواعظ</Host>
        <p className="px-1 text-[1.2em] text-hero-gold">و</p>
        <Host>إسراء العود</Host>
      </div>

      <Line>بدعوتكم لحضور حفل زفاف</Line>

      <h1 className="grid grid-cols-[1fr_auto_1fr] items-center font-amiri font-normal" style={{ width: u(236) }}>
        <Person relation="ابنها" {...GROOM} />
        <span className="text-hero-gold" style={{ ...text(23.5, 33), paddingTop: u(12) }}>على </span>
        <Person relation="عقيلتها" {...BRIDE} />
      </h1>

      <Line>وذلك بمشيئة الله تعالى</Line>

      <div
        className="grid grid-cols-3 divide-x divide-x-reverse divide-hero-gold/40"
        style={{ ...text(13.4, 21), width: u(262) }}
      >
        <Detail
          icon={
            <>
              <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
              <path d="M3.5 9.5h17M8 3v4M16 3v4M8 13h.01M12 13h.01M16 13h.01M8 16.7h.01M12 16.7h.01" />
            </>
          }
        >
          <span>السبت</span>
          <Num>{DATE_TEXT}</Num>
        </Detail>
        <Detail
          icon={
            <>
              <circle cx="12" cy="12" r="8.7" />
              <path d="M12 7v5l3.2 2" />
            </>
          }
        >
          <span>الساعة</span>
          <span>
            <Num>٧</Num> مساءً
          </span>
        </Detail>
        <Detail
          icon={
            <>
              <path d="M12 21.2s-6.8-6.1-6.8-11.3a6.8 6.8 0 0 1 13.6 0c0 5.2-6.8 11.3-6.8 11.3Z" />
              <circle cx="12" cy="9.8" r="2.4" />
            </>
          }
        >
          <span>قاعة</span>
          <span className="whitespace-nowrap">فندق بوليفارد</span>
        </Detail>
      </div>

      <p className="text-hero-soft" style={text(12.6, 18)}>
        يمنع التصوير بكافة أنواعه
        <br />
        يمنع اصطحاب الأطفال
      </p>
    </div>

    {/* on tall screens the wall stays bare for a moment above the gate */}
    <div aria-hidden="true" className="grow-[1.4]" />

    {/* the closing line stands in the doorway of the gate */}
    <div className="relative mx-auto shrink-0" style={{ width: u(220) }}>
      <img src={gate} alt="" draggable={false} className="block w-full select-none" />
      <p className="absolute inset-x-0 font-amiri" style={{ ...text(16, 24), bottom: u(12) }}>
        أفراحنا
        <br />
        تزدان
        <br />
        بحضوركم
      </p>
    </div>
  </section>
);
