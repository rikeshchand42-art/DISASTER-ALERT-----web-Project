const badgeStyles = {
  critical: "bg-red-100 text-red-800 ring-red-200",
  warning: "bg-amber-100 text-amber-900 ring-amber-200",
  safe: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  neutral: "bg-slate-100 text-slate-700 ring-slate-200",
};

export default function Badge({ tone = "neutral", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${badgeStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
