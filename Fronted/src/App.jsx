import { useEffect, useState } from "react";

function App() {
    const [flashcards, setFlashcards] = useState([]);
    const [index, setIndex] = useState(0);
    const [isFront, setIsFront] = useState(true);

    useEffect(() => {
        fetch("http://localhost:4000/api/flashcards")
            .then((res) => res.json())
            .then((data) => setFlashcards(data))
            .catch((err) => console.error("Error fetching flashcards:", err));
    }, []);

    function handleFrontBack() {
        setIsFront((prev) => !prev);
    }

    function handleBack() {
        if (flashcards.length === 0) return;
        setIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
        setIsFront(true);
    }

    function handleNext() {
        if (flashcards.length === 0) return;
        setIndex((prev) => (prev + 1) % flashcards.length);
        setIsFront(true);
    }

    return (
        <>


            <div className="Big-flashCard">
                {flashcards.length > 0 && (
                    <button onClick={handleFrontBack}>
                        <h2 key={index}>
                            {isFront
                                ? flashcards[index].Front
                                : flashcards[index].Back}
                        </h2>

                    </button>
                )}

                <div className="mini-buttons">
                    <button onClick={handleBack}>Back</button>
                    <button onClick={handleNext}>Next</button>
                </div>
            </div>
        </>
    );
}

export default App;
