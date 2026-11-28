import StarMark from "./StarMark";

export default function Wordmark({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[22px] font-bold tracking-tight ${className}`}>
      <StarMark />
      Amanah
    </span>
  );
}
