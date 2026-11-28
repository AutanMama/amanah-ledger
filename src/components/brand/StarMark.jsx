// Two overlapping squares make the eight-point star; the square at the
// centre is the sealed box, money kept in trust.
export default function StarMark({ className = "size-7" }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden>
      <rect x="9" y="9" width="26" height="26" className="fill-laterite" />
      <rect x="9" y="9" width="26" height="26" className="fill-laterite" transform="rotate(45 22 22)" />
      <rect x="17" y="17" width="10" height="10" className="fill-page" />
    </svg>
  );
}
