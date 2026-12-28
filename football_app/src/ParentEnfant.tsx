import { useState } from "react"

export function Parent() {

    const [message, setMessage] = useState<string>("Message depuis le parent");
    
    const validateur=(texte: string) =>{
    if (texte.length > 30) {
        throw new Error("le texte est trop long ");
    }
    else {
        setMessage
    }

}

    console.log("rendu");
    console.log(message);

    return (
        <Enfant text={message} setText={setMessage} />

    )
}

interface EnfantProps {
    text: string,
    setText: (newText: string) => void
}

export function Enfant({ text, setText }: EnfantProps) {
    const clearTextHandle = () => setText("");

    const [initialText,setInitial] = useState(text);

    const resetTextHandle = () => setText(initialText);

    return (
        <div>
            <p>{text}</p>
            <button onClick={clearTextHandle}>Clear</button>
            <button onClick={resetTextHandle}>Reset </button>
        </div>
    )
   }



