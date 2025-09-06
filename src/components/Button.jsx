import "./Button.css"

export default function Button({type, label}){
    return(
        <button className = "__button" type={type}>
            {label}
        </button>
    )
}
