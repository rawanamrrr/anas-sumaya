import { toArabicDigits } from "@/lib/event";

type CountdownUnitProps = {
  value: number;
  label: string;
};

// Sizes use `cqw` (1% of the section width) so the numbers scale with the framed label.
export const CountdownUnit = ({ value, label }: CountdownUnitProps) => {
  return (
    <div className="box-border text-center">
      <div className="font-amiri text-hero-ink" style={{ fontSize: "8.6cqw", lineHeight: 1.1 }}>
        {toArabicDigits(String(value).padStart(2, "0"))}
      </div>
      <div className="font-messiri text-hero-soft" style={{ fontSize: "3.7cqw", lineHeight: 1.4 }}>
        {label}
      </div>
    </div>
  );
};
