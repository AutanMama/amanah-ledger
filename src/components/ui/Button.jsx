const VARIANTS = {
  primary: "bg-ink text-page hover:opacity-90",
  approve: "bg-laterite text-on-laterite hover:opacity-90",
  secondary: "border border-line bg-card text-ink hover:bg-sunk",
  ghost: "text-ink hover:bg-sunk",
};

export default function Button({ as: Tag = "button", variant = "primary", className = "", children, ...props }) {
  return (
    <Tag
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-[6px] px-4 text-[15px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
