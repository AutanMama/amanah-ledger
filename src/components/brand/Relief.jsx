// A row of small triangles taken from Hausa wall relief. Used as a divider.
export default function Relief({ className = "" }) {
  return (
    <div
      aria-hidden
      className={`h-2 text-laterite opacity-60 ${className}`}
      style={{
        background:
          "linear-gradient(135deg, currentColor 25%, transparent 25%) 0 0 / 8px 8px, linear-gradient(225deg, currentColor 25%, transparent 25%) 0 0 / 8px 8px",
      }}
    />
  );
}
