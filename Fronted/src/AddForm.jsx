import React, { useState } from "react";

function AddForm({ refresh }) {
    const [front, setFront] = useState("");
    const [back, setBack] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const flashCard = { Front: front, Back: back };

        try {
            const response = await fetch("http://localhost:4000/api/flashcards", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(flashCard),
            });

            const json = await response.json();

            if (!response.ok) {
                setError(json.error || "Failed to add flashcard.");
            } else {
                setFront("");
                setBack("");
                setError("");
                if (refresh) refresh();
            }
        } catch (err) {
            setError("Server connection error.");
            console.error(err);
        }
    };

    return (
        <div className="container-Form">
            <form onSubmit={handleSubmit}>
                <h3>Add Flashcard</h3>

                <label>Word / Term / Question:</label>
                <input
                    type="text"
                    value={front}
                    onChange={(e) => setFront(e.target.value)}
                    placeholder="Enter front text..."
                    required
                />

                <label>Definition / Meaning / Answer:</label>
                <input
                    type="text"
                    value={back}
                    onChange={(e) => setBack(e.target.value)}
                    placeholder="Enter back text..."
                    required
                />

                <button type="submit">Add Flashcard</button>

                {error && <div className="error">{error}</div>}
            </form>
        </div>
    );
}

export default AddForm;