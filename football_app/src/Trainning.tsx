
// export default function SynthaxeJsx() {
//     const todos = ["devoir", "lecture", "repos", "revision"];
//     return <>
//         <ul>
//             {
//                 todos.map((todo, index) =>
//                     <li key={index} > {todo} </li>
//                 )}
//         </ul>
//     </>
// }


export default function Show(){

    const handleClick= ()=>{
        alert("cliquer ici")
        
    }

    return <button onClick={handleClick} >
            visiter ici 
    </button>


}