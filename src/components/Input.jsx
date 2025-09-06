import "./Input.css"

export default function Input({type, name, placeholder, htmlFor, label}){
    return(
        <div>
            <label className = "__inputlabel" htmlFor={htmlFor}>{label}</label>
            <input className = "__input" type={type} name={name} placeholder={placeholder} />
        </div>
    )
}