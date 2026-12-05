import { twMerge } from "tailwind-merge"
import { themeColors } from "../../styles/variants"

export default function Container ({
    bgColor = "blue",
    className,
    children
}) {
    const classes = twMerge(
        "p-14 rounded-3xl drop-shadow-lg",
        themeColors[bgColor],
        className
    )
    
    return (
        <div
            className={classes}
        >
            {children}
        </div>
    )
}