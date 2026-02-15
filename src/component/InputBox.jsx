// import { useRef, useState } from "react"

// function InputBox() {
//     const [input, setInput] = useState("")

//     function handleInput(e){
//         setInput(e.target.value)
//     }
//     function clearInput(){
//         setInput("")
//     }

//     return (
//         <>
//             <input type="text" value={input}  onChange={handleInput}/>
//             <button onClick={clearInput}>clear input</button>
//         </>
//     )
// }


// function InputBox() {
//     const inputRef = useRef("")

//     function change() {
//         console.log(inputRef.current.value);
//         inputRef.current.value = ""
//     }

//     return (
//         <>
//             <input type="text" ref={inputRef} />
//             <button onClick={change}>click</button>
//         </>
//     )
// }

// export default InputBox
