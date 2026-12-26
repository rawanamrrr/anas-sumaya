import ring from "@/assets/hero/chandelier-ring.webp";
import lamp from "@/assets/hero/chandelier-lamp.webp";
import { useMusic } from "@/lib/music";

// Flame positions, in % of the chandelier picture.
const FLAMES = [
  [19.1, 40.9], [26.2, 36.7], [34.3, 33.7], [41.9, 19.4], [56.9, 19.4], [64.9, 33.7], [72.9, 36.9], [79.7, 40.9],
  [31.1, 42], [68.5, 41.3],
];

// Crystal tips that catch the light now and then, in % of the same picture: [x, y, seconds to wait].
const GLINTS = [
  [49.3, 93.2, 1.2], [35.8, 82, 3.9], [62.9, 82.6, 6.4], [26.9, 74.2, 5.1], [72.6, 74.6, 2.5],
];

export const Chandelier = ({ className = "" }: { className?: string }) => {
  // The music button appears at the moment the intro ends, so it also tells us the invitation is open.
  const { visible: isOpen } = useMusic();

  return (
    <div className={`relative ${isOpen ? "is-lit" : ""} ${className}`} aria-hidden="true">
      {/* the ceiling ring stays still; the lamp sways under it, and its crystals follow a moment later */}
      <img src={ring} alt="" draggable={false} className="block w-full select-none" />
      <div className="lamp-sway absolute inset-0">
        <img src={lamp} alt="" draggable={false} className="lamp-body absolute inset-0 block w-full select-none" />
        <div className="lamp-crystals absolute inset-0">
          <img src={lamp} alt="" draggable={false} className="block w-full select-none" />
          {GLINTS.map(([x, y, wait]) => (
            <span
              key={x}
              className="glint"
              style={{ left: `${x}%`, top: `${y}%`, "--wait": `${wait}s` } as React.CSSProperties}
            />
          ))}
        </div>
        {FLAMES.map(([x, y]) => (
          <span
            key={`${x}-${y}`}
            className="candle"
            style={{ left: `${x}%`, top: `${y}%`, "--delay": `${Math.round(Math.abs(x - 49.4) * 28)}ms` } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
};
