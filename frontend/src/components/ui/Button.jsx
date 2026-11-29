export default function Button ({ size = "small", bgColor = "default", label, icon, onClick }) {
    const def = " text-white rounded-lg"
    const sizes = {
        small:  "px-4 py-2 text-base",
        big:    "px-12 py-4 text-2xl",
    }
    const colors = {
        default:    "bg-neutral-600",
        dark:       "bg-zinc-800"
    }


    return (
        <button className={`${sizes[size]} ${colors[bgColor]} ${def}`}>
            {label}
        </button>
    )
}