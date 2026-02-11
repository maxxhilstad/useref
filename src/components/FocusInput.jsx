
import { useRef } from 'react'

const FocusInput = () => {

    const inputRef = useRef(null)

    return (
        <>
            <input type="text" ref={inputRef}/>
            <button onClick={() => inputRef.current.focus()}
            >Focus Input</button>
        </>
    )
}

export default FocusInput