//  import Profil from "./Profil";

import { useState } from "react";
// import Commandes from "./Profil";

// export default function Appl (){
//     return (
//             <div>
//                 <p>Mon Profil </p>
//                 <Profil nom="ali" prenom="baba" age ={20} />
//             </div>

//     );
// }

// export default  function Appl(){
//     const [count, setCount] = useState(0);
//     return (
//         <div>
//             <h1>compteur: {count} </h1>
//             <Commandes 
//                 onplus={ ()=>{ setCount(count+1)} }
//                 onmoins={  ()=>{ setCount(count-1)} }

//             />


//         </div>
//     )

// }

// function Saisie({saisirNom}){

//     return (
//            <input type="text" 
//            name="" id="" 
//            placeholder="saisr nom"
//            onChange={ (e)=>saisirNom(e.target.value)}
//            />
//     )
// }

// export default function App(){
//     const[nom,setNom]=useState("")

//     return (
//         <div>
//             <Saisie saisirNom={setNom} />
//             <h1>nom: {nom} </h1>
//         </div>

//     )
// }


function FormulaireContact({ ajouter, selection, modifier, annuler }) {

    const [nom, setNom] = useState(selection?.nom || "");
    const [tel, setTel] = useState(selection?.tel || "");

    const envoyer = (e) => {
        e.preventDefault();
        if (!nom.trim() || !tel.trim()) return;
        if (selection) modifier({ ...selection, nom, tel });
        else ajouter({ id: Date.now(), nom, tel });
        setNom("");
        setTel("");
    };
    return (
        <form onSubmit={envoyer}>
            <input value={nom} placeholder="Nom"
                onChange={(e) => setNom(e.target.value)} />
            <input value={tel} placeholder="Téléphone"
                onChange={(e) => setTel(e.target.value)} />
            <button>{selection ? "Enregistrer" : "Ajouter"}</button>
            {selection && (
                <button type="button" onClick={annuler}>Annuler</button>
            )}
        </form>
    );
}
function ListeContacts({ contacts, choisir, supprimer }) {
    return (
        <ul>
            {contacts.map((c) => (
                <li key={c.id}>
                    {c.nom} — {c.tel}
                    <button onClick={() => choisir(c)}>Modifier</button>
                    <button onClick={() => supprimer(c.id)}>Supprimer</button>
                </li>
            ))}
        </ul>
    );
}
export default function Appl() {
    const [contacts, setContacts] = useState([]);
    const [selection, setSelection] = useState(null);
    const ajouter = (c) => setContacts([...contacts, c]);
    const modifier = (cModifie) => {
        setContacts(contacts.map((c) =>
            c.id === cModifie.id ? cModifie : c
        ));
        setSelection(null);
    };
    const supprimer = (id) =>
        setContacts(contacts.filter((c) => c.id !== id));
    return (
        <div>
            <h1>Mes contacts</h1>
            <FormulaireContact
                key={selection?.id ?? "nouveau"}
                ajouter={ajouter}
                selection={selection}
                modifier={modifier}
                annuler={() => setSelection(null)}
            />
            <ListeContacts
                contacts={contacts}
                choisir={setSelection}
                supprimer={supprimer}
            />
        </div>
    );
}