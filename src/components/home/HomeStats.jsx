import { serif, sans, wrap, grid } from "./shared";
import { CountUp } from "@/components/ui/CountUp";

const stats = [
  { value: 11, suffix: "+", label: "Years of heritage" },
  { value: 380, suffix: "+", label: "Celebrations" },
  { value: 50, suffix: "k+", label: "Guests" },
  { value: 26, suffix: "+", label: "Destinations" },
];

export default function HomeStats() {
  return (
    <section className={`${sans.className} bg-[#1e3246] text-white`}>
      <div className={`${wrap} ${grid} text-center`}>
        {stats.map(({ value, suffix, label }) => (
          <div key={label}>
            <div className={`${sans.className} text-5xl tabular-nums text-[#d4b574]`}>
              <CountUp end={value} suffix={suffix} />
            </div>
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
