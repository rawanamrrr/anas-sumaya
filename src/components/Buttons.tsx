// Luxury double-framed button shared by the map link and RSVP form.
const outer =
  "group inline-block border border-champagne/70 bg-ivory/80 p-[4px] text-espresso shadow-card transition-all duration-300 hover:border-champagne-dark hover:bg-ivory disabled:opacity-60";
const inner =
  "block border border-champagne/35 px-9 py-3 font-messiri text-[16px] font-medium leading-6 transition-colors duration-300 group-hover:border-champagne/65";

export const ButtonLink = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={outer}>
    <span className={inner}>{children}</span>
  </a>
);

export const SubmitButton = ({ disabled, children }: { disabled?: boolean; children: string }) => (
  <button type="submit" disabled={disabled} className={outer}>
    <span className={inner}>{children}</span>
  </button>
);
