/**
 * Reusable form field supporting standard inputs, read-only display inputs,
 * helper text, inline errors, and an optional trailing slot (e.g. password toggle).
 */
export default function FormField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  readOnly = false,
  autoComplete,
  helperText,
  error,
  rightElement,
}) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-800 mb-1.5"
      >
        {label}
        {required && (
          <span className="text-red-700 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <input
          id={id}
          name={name || id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          readOnly={readOnly}
          autoComplete={autoComplete}
          aria-describedby={describedBy}
          aria-invalid={error ? "true" : undefined}
          className={`w-full h-11 rounded-lg border px-3.5 text-base transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 ${
            rightElement ? "pr-12" : ""
          } ${
            readOnly
              ? "bg-slate-100 text-slate-800 border-slate-300 cursor-not-allowed"
              : error
                ? "bg-white text-slate-900 border-red-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                : "bg-white text-slate-900 border-slate-300 placeholder:text-slate-500 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/30"
          }`}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {rightElement}
          </div>
        )}
      </div>

      {helperText && (
        <p id={helperId} className="mt-1.5 text-sm text-slate-600">
          {helperText}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
