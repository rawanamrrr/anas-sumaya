import type { ReactNode } from "react";
import silk from "@/assets/generated/nude-silk-backdrop.jpg";

// One silk cloth behind several sections: it stays still while they scroll over it, so there is no seam between
// them and it never stretches when the RSVP letter opens.
export const SilkBackdrop = ({ children }: { children: ReactNode }) => (
  <div className="relative bg-[#e4d2bf]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <img src={silk} alt="" draggable={false} className="silk-cloth sticky top-0 w-full select-none object-cover" />
    </div>
    <div className="relative">{children}</div>
  </div>
);
