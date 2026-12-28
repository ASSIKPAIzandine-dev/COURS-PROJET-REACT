import { useState } from "react";

export default function Compteur() {
    console.log("Render");
    
    // declaration (hooks )
    const [nbr,setNbr] = useState<number>(8);

    // actions
    const incrementer = (e) => {
        console.log("+1");
        setNbr(prev_bre=> prev_bre+1);
        console.log(nbr);
        setNbr(prev_bre=> prev_bre+1);
        console.log(nbr);
    }


    const decrementer = (e) => {
        console.log("-1");
        if(nbr>0){
            setNbr(nbr-1);
            console.log(nbr);
        }
    }


    console.log(nbr);
    // Render
    return (
        <div>
            <h3>Compteur</h3>
            <button onClick={incrementer} >+</button>
            <p>{nbr}</p>
            <button  onClick={decrementer} >-</button>

        </div>
    )
}