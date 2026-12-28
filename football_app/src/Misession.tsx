import { useState } from "react";

class Book {
    title: string;
    author: string;
    editionYear: number

    constructor(title: string, author: string, editionYear: number) {
        this.title = title;
        this.author = author;
        this.editionYear = editionYear
    }
}

export function DisplayBooks(listeLivres: [Book]) {

    //console.log(listeLivres);
    const liste_livres = []
    liste_livres.push(listeLivres)
    console.log(liste_livres);

    return (<div>
        <h1>liste des livres</h1>
        <table border={1} cellPadding={12} cellSpacing={2} >
            <thead>

                <tr>
                    <th>Title</th>
                    <th>Author,</th>
                    <th>Edition Year</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>


                {

                    liste_livres.map((livre, index) =>
                        <tr>

                            <td> {livre.title} </td>
                            <td>{livre.author}</td>
                            <td> {livre.editionYear} </td>
                            <td>
                                <button>éditer</button>
                                <button>supprimer</button>
                            </td>
                        </tr>
                    )}

            </tbody>
        </table>
    </div>
    );

}


function Misession() {
    const [books, setBook] = useState<Book[]>([

        { "title": "fonctionnaires", "author": "Sembène ousmane", "editionYear": 2010 },
        { "title": "la pluie", "author": "woleya", "editionYear": 2014 },
        { "title": "a dakar", "author": "bernand Dadie", "editionYear": 2012 },


    ]
    );

    //console.log(books);
    //liste_livres.push(books)
    
}

function BookForm() {
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [editionYear, setEditionYear] = useState<number>(0);

    const valider_title = title.trim().length >= 3;


    return (
        <form >
            <input value={title} placeholder="title"
                onChange={(e) => setTitle(e.target.value)} />
            <input value={author} placeholder="author"
                onChange={(e) => setAuthor(e.target.value)} />

            <input value={editionYear} placeholder="edition Year"
                onChange={(e) => setEditionYear(e.target.value)} />

            <button>Enregistrer</button>
        </form>


    );

}






