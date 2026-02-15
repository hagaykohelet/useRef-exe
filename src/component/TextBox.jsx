import { useRef } from "react"

function TextBox() {
    const inputRef = useRef("")
    function change() {
        window.alert(inputRef.current.value);
        inputRef.current.value = ""
    }
    return (
        <>
            <input type="text" ref={inputRef}/>
            <button onClick={change}>show value</button>
        </>
    )
}

export default TextBox