import React, { useState, useEffect } from "react";

export interface Book {
    id: number;
    title: string;
    author: string;
    editionYear: number;
}

interface DisplayBooksProps {
    books: Book[];
    onDelete: (id: number) => void;
    onEdit: (book: Book) => void;
}

export function DisplayBooks({ books, onDelete, onEdit }: DisplayBooksProps) {
    return (
        <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Edition Year</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {books.map((book) => (
                    <tr key={book.id}>
                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.editionYear}</td>
                        <td>
                            <button onClick={() => onEdit(book)} style={{ marginRight: "8px" }}>
                                Éditer
                            </button>
                            <button onClick={() => onDelete(book.id)}>
                                Supprimer
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// --- Props pour BookForm ---
interface BookFormProps {
    onAddBook: (newBook: Book) => void;
    onUpdateBook: (updatedBook: Book) => void;
    bookToEdit: Book | null;
    onCancelEdit: () => void;
}

// 5 & 7. Composant formulaire (Ajout + Modification + Validation)
export function BookForm({
    onAddBook,
    onUpdateBook,
    bookToEdit,
    onCancelEdit,
}: BookFormProps) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [editionYear, setEditionYear] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    // Remplir le formulaire si on clique sur "Éditer"
    useEffect(() => {
        if (bookToEdit) {
            setTitle(bookToEdit.title);
            setAuthor(bookToEdit.author);
            setEditionYear(String(bookToEdit.editionYear));
            setErrorMessage("");
        } else {
            setTitle("");
            setAuthor("");
            setEditionYear("");
        }
    }, [bookToEdit]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Règle 1 : titre d'au moins 3 caractères
        if (title.trim().length < 3) {
            setErrorMessage("Le titre doit comporter au moins 3 caractères.");
            return;
        }

        // Règle 2 : année d'édition supérieure à 2015
        const yearNumber = Number(editionYear);
        if (!editionYear || yearNumber <= 2015) {
            setErrorMessage("L'année d'édition doit être supérieure à 2015.");
            return;
        }

        // Vérification simple que l'auteur n'est pas vide
        if (author.trim() === "") {
            setErrorMessage("Veuillez saisir le nom de l'auteur.");
            return;
        }

        // Tout est valide : on efface l'erreur
        setErrorMessage("");

        if (bookToEdit) {
            // Mode modification (Étape 7)
            onUpdateBook({
                id: bookToEdit.id,
                title: title.trim(),
                author: author.trim(),
                editionYear: yearNumber,
            });
        } else {
            // Mode ajout (Étape 5)
            onAddBook({
                id: Date.now(), // Génère un identifiant unique simple
                title: title.trim(),
                author: author.trim(),
                editionYear: yearNumber,
            });
        }

        // Vider les champs après validation
        setTitle("");
        setAuthor("");
        setEditionYear("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
            <h3>{bookToEdit ? "Modifier le livre" : "Ajouter un nouveau livre"}</h3>
            {errorMessage && (
                <p style={{ color: "red", fontWeight: "bold" }}>{errorMessage}</p>
            )}
            <div style={{ marginBottom: "8px" }}>
                <label>Titre : </label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>
            <div style={{ marginBottom: "8px" }}>
                <label>Auteur : </label>
                <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
            </div>
            <div style={{ marginBottom: "8px" }}>
                <label>Année d'édition : </label>
                <input
                    type="number"
                    value={editionYear}
                    onChange={(e) => setEditionYear(e.target.value)}
                />
            </div>
            <button type="submit">
                {bookToEdit ? "Mettre à jour" : "Ajouter"}
            </button>
            {bookToEdit && (
                <button
                    type="button"
                    onClick={onCancelEdit}
                    style={{ marginLeft: "8px" }}
                >
                    Annuler
                </button>
            )}
        </form>
    );
}

// 4, 6 & 7. Composant principal Misession
export default function Misession() {
    // Initialisation avec 3 livres différents
    const [books, setBooks] = useState<Book[]>([
        { id: 1, title: "Clean Code", author: "Robert C. Martin", editionYear: 2018 },
        { id: 2, title: "React pour les débutants", author: "Jean Dupont", editionYear: 2021 },
        { id: 3, title: "TypeScript Moderne", author: "Marie Curie", editionYear: 2023 },
    ]);

    // Livre actuellement sélectionné pour modification
    const [bookToEdit, setBookToEdit] = useState<Book | null>(null);

    // 5. Ajouter un livre (Correction appliquée ici)
    const handleAddBook = (newBook: Book) => {
        setBooks([...books, newBook]);
    };

    // 6. Supprimer un livre
    const handleDeleteBook = (id: number) => {
        const updatedList = books.filter((book) => book.id !== id);
        setBooks(updatedList);
        // Si on supprime le livre en cours d'édition, on réinitialise le formulaire
        if (bookToEdit && bookToEdit.id === id) {
            setBookToEdit(null);
        }
    };

    // 7. Mettre à jour un livre
    const handleUpdateBook = (updatedBook: Book) => {
        const updatedList = books.map((book) =>
            book.id === updatedBook.id ? updatedBook : book
        );
        setBooks(updatedList);
        setBookToEdit(null);
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h1>Gestion de la collection de livres</h1>
            <BookForm
                onAddBook={handleAddBook}
                onUpdateBook={handleUpdateBook}
                bookToEdit={bookToEdit}
                onCancelEdit={() => setBookToEdit(null)}
            />
            <DisplayBooks
                books={books}
                onDelete={handleDeleteBook}
                onEdit={(book) => setBookToEdit(book)}
            />
        </div>
    );
}
