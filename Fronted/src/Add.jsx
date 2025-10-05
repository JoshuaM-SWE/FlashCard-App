import React, { useEffect, useState } from "react";
import AddForm from "./AddForm.jsx";
import { formatDistanceToNow } from "date-fns";

function Add() {
    const [flashcards, setFlashcards] = useState([]);

    useEffect(() => {
        fetchFlashcards();
    }, []);

    const fetchFlashcards = () => {
        fetch("http://localhost:4000/api/flashcards")
            .then((res) => res.json())
            .then((data) => setFlashcards(data))
            .catch((err) => console.error("Error fetching flashcards:", err));
    };

    const handleDelete = (id) => {
        fetch(`http://localhost:4000/api/flashcards/${id}`, {
            method: "DELETE",
        })
            .then(() => setFlashcards(flashcards.filter((card) => card._id !== id)))
            .catch((err) => console.error("Error deleting flashcard:", err));
    };

    return (
        <div>
            <h2>Flashcards Manager</h2>
            <div>

            </div>
            <div className="Add-page-layout">
                <div className="list-FlashCards">
                    {flashcards.length === 0 && <p>No flashcards available.</p>}
                    {flashcards.map((card) => (
                        <div key={card._id} className="flashcard">
                            <h4><strong>Front:</strong> {card.Front}</h4>
                            <p><strong>Back:</strong> {card.Back}</p>
                            {card.createdAt && (
                                <p>
                                    <em>
                                        {formatDistanceToNow(new Date(card.createdAt), {
                                            addSuffix: true,
                                        })}
                                    </em>
                                </p>
                            )}
                            <button onClick={() => handleDelete(card._id)}>Delete</button>
                        </div>
                    ))}
                </div>

                <div className="Right-panel">
                    <AddForm refresh={fetchFlashcards} />
                </div>
            </div>
        </div>
    );
}

export default Add;