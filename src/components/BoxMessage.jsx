import "./BoxMessage.css"

export default function BoxMessage({message, error}){
    return(
        <div className = {error === true ? "__box-message error" : "__box-message success"}>
            {message}
        </div>
    )
}
