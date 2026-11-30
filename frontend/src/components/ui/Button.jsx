import { buttonVariants, textColors } from "../../styles/variants.js"

export default function Button ({ textColor = "default", size = "small", bgColor = "default", label, icon, onClick }) {

    const classes = [
        "rounded-lg",
        textColors[textColor],
        buttonVariants.color[bgColor],
        buttonVariants.size[size],
        icon && "inline-flex items-center justify-center gap-2",
    ].filter(Boolean).join(" ")

    return (
        <button className={classes} onClick={onClick}>
            {icon && <img src={icon} alt="" className="h-6 w-6"/>}
            {label}
        </button>
    )
}