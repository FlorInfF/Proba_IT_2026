import { twMerge } from "tailwind-merge";
import searchIcon from "../../assets/search_icon.svg";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search",
  className = "",
}) {
  return (
    <div
      className={twMerge(
        "flex items-center gap-3 rounded-full border border-neutral-500 bg-neutral-300/90 px-5 py-2 shadow-sm",
        className
      )}
    >
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent text-neutral-800 placeholder:text-neutral-600 focus:outline-none"
      />
      <img src={searchIcon} alt="" className="h-5 w-5 shrink-0 opacity-80" />
    </div>
  );
}
