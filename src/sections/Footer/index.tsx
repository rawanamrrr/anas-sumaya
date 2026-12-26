import gate from "@/assets/hero/closing-gate.webp";
import flowersBL from "@/assets/hero/closing-bl.webp";
import flowersBR from "@/assets/hero/closing-br.webp";
import { Num } from "@/components/Num";
import { BRIDE, DATE_TEXT, GROOM } from "@/lib/event";

// Sized in `--f` (see .closing): one design pixel of a 390 wide phone.
const f = (n: number) => `calc(${n} * var(--f))`;
const text = (size: number, line: number) => ({ fontSize: f(size), lineHeight: f(line) });

const Flowers = ({ src, side }: { src: string; side: string }) => (
  <img
    src={src}
    alt=""
    draggable={false}
    className={`pointer-events-none absolute bottom-0 w-[min(23%,190px)] select-none ${side}`}
  />
);

// The invitation ends at the hero's own gate, now with the couple's names standing in it.
export const Footer = () => (
  <footer className="closing relative text-center font-messiri text-hero-ink">
    <div className="closing-scene relative overflow-hidden" style={{ paddingTop: f(44) }}>
      {/* physical sides: the relief pictures are not mirrored for Arabic */}
      <Flowers src={flowersBL} side="left-0" />
      <Flowers src={flowersBR} side="right-0" />

      <p className="relative font-amiri" style={text(27, 43)}>
        ننتظركم بكل محبة
      </p>
      <p className="relative" style={text(17, 31)}>
        السبت <Num>{DATE_TEXT}</Num>
      </p>

      <div className="relative mx-auto" style={{ width: f(338), marginTop: f(36) }}>
        <div aria-hidden="true" className="closing-glow" />
        <img src={gate} alt="" draggable={false} className="relative block w-full select-none" />
        <p className="absolute inset-x-0 font-amiri" style={{ ...text(43, 54), bottom: f(30) }}>
          <span className="block">{GROOM.first} </span>
          <span className="block text-hero-gold" style={text(25, 29)}>و</span>
          <span className="block">{BRIDE.first}</span>
        </p>
      </div>
    </div>

    <p className="bg-[#ebdfd2] px-6 pb-4 pt-3 text-[14px] leading-[1.8]">
      صُنعت بحب من{" "}
      <a
        href="https://invitations.digitivaa.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 transition-opacity hover:opacity-75"
      >
        <bdi>Digitiva</bdi>
      </a>
    </p>
  </footer>
);
