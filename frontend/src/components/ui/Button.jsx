import { buttonVariants, textColors } from "../../styles/variants.js"

export default function Button ({ textColor = "default", size = "small", bgColor = "default", label, icon, onClick }) {

    const classes = [
        "rounded-lg",
        textColors[textColor],
        buttonVariants.color[bgColor],
        buttonVariants.size[size]
    ].filter(Boolean).join(" ")

    return (
        <button className={classes}>
            {label}
        </button>
    )
}