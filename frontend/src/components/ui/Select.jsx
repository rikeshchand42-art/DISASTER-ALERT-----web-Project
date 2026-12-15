export default function Select({
  label,
  id,
  error,
  options = [],
  className = "",
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-800">
          {label}
        </label>
      )}
      <select
        id={id}
        aria-invalid={error ? "true" : "false"}
        className={`min-h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 outline-none focus:border-navy-900 focus:ring-2 focus:ring-slate-200 ${
          error ? "border-red-500" : "border-slate-300"
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
