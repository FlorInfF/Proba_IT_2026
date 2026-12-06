import { twMerge } from "tailwind-merge"
import { buttonVariants, textColors } from "../../styles/variants.js"

export default function Button ({
    textColor = "default",
    size = "small",
    bgColor = "default",
    label,
    icon,
    onClick,
    type = "button",
    disabled = false,
    className
})
{

    const classes = twMerge(
        "rounded-lg drop-shadow-lg transition-opacity disabled:opacity-60 disabled:cursor-not-allowed",
        textColors[textColor],
        buttonVariants.color[bgColor],
        buttonVariants.size[size],
        icon && "inline-flex items-center justify-center gap-2",
        className,
    )

    return (
        <button type={type} disabled={disabled} className={classes} onClick={onClick}>
            {icon && <img src={icon} alt="" className="h-6 w-6"/>}
            {label}
        </button>
    )
}