import type { ReactNode } from "react";

// Dates and times use Amiri numerals for traditional Arabic proportions (in El Messiri, ٧ looks like a Latin U).
export const Num = ({ children }: { children: ReactNode }) => (
  <span className="whitespace-nowrap font-amiri text-[1.18em] leading-none">{children}</span>
);
