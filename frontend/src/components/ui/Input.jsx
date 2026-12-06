import { twMerge } from "tailwind-merge";

export default function Input({
  icon,
  title,
  placeholder,
  type = "text",
  value,
  onChange,
  required = false,
  error = "",
  className = "",
}) {
  return (
    <div className={twMerge("w-full", className)}>
      <div
        className={twMerge(
          "flex items-center gap-3 border-b pb-2 transition-colors",
          error ? "border-red-400" : "border-white/75 focus-within:border-white"
        )}
      >
        {icon && <img src={icon} alt="" className="h-5 w-5 shrink-0 opacity-90" />}
        <input
          name={title}
          placeholder={placeholder}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full bg-transparent text-white placeholder:text-white/75 focus:outline-none"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-200">{error}</p>}
    </div>
  );
}
