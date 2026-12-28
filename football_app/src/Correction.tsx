import { useState } from "react";

interface Book {
    id: number;
    title: string;
    author: string;
    editionYear: string;
}

interface DisplayBooksProps {
    books: Book[]
}


export function DisplayBooks({ books }: DisplayBooksProps) {

    return (
        <main>
            <table border={1} >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>editionYear</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        books.map((book, index) =>

                            <tr key={index} >
                                <td> {book.id} </td>
                                <td> {book.title} </td>
                                <td> {book.author} </td>
                                <td> {book.editionYear} </td>
                                <td>
                                    <button>Editer</button>
                                    <button>Delete</button>
                                </td>
                            </tr>
                        )}

                </tbody>

            </table>
        </main>
    )
}


export default function Misession() {
    const [books, setBooks] = useState<Book[]>([

        { "id": 1, "title": "fonctionnaires", "author": "Sembène ousmane", "editionYear": "2010" },
        { "id": 2, "title": "la pluie", "author": "woleya", "editionYear": "2014" },
        { "id": 3, "title": "a dakar", "author": "bernand Dadie", "editionYear": "2012" },
    ]);
    return (
        <DisplayBooks books={books} />
    )
}




