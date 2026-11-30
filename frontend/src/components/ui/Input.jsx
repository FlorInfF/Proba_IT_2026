export default function Input ({
    icon,
    title,
    placeholder,
    type,
    onChange,
}) {
    

    return (
    <div className="">
        {icon && <img src={icon} alt="" className="h-6 w-6"/>}
        <input
            name={title}
            
            placeholder={placeholder}
            type={type}

            className="bg-transparent"
            
        />
        <hr style={{marginLeft: 20, marginRight: 20}}/>
    </div>
    );
}