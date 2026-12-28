// export default function  Profil({nom,prenom,age}){
//     return ( <div>
//             <p> nom: {nom} </p>
//             <p> prenom: {prenom} </p>
//             <p> age: {age} </p>

//     </div>
//     );
// }

// export default function Commandes({onplus,onmoins}){
//     return (
//         <div>
//                 <button onClick={onplus} >incrementer</button>
//                  <button onClick={onmoins} >decrementer</button>
//         </div>

//     );
// }
import { useState } from "react";
export default function App() {
    const [nom, setNom] = useState("");
    const [email, setEmail] = useState("");

    const [motDePasse, setMotDePasse] = useState("");
    const nomOK = nom.trim().length >= 3;

    const emailOK = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    const mdpOK = motDePasse.length >= 6;
    const valide = nomOK && emailOK && mdpOK;

    const envoyer = (e) => {
        e.preventDefault();
        if (valide) alert("Inscription réussie !");
    };
    return (
        <form onSubmit={envoyer}>
            <input value={nom} placeholder="Nom"
                onChange={(e) => setNom(e.target.value)} />

            {!nomOK && <p>Nom : 3 caractères minimum.</p>}

            <input value={email} placeholder="Email"
                onChange={(e) => setEmail(e.target.value)} />

            {!emailOK && <p>Adresse email invalide.</p>}

            <input type="password" value={motDePasse}
                placeholder="Mot de passe"
                
                onChange={(e) => setMotDePasse(e.target.value)} />
            {!mdpOK && <p>6 caractères minimum.</p>}
            <button disabled={!valide}>S'inscrire</button>
        </form>
    );
}
