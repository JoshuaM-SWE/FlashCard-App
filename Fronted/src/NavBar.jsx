import { useState } from "react";
import Add from "./Add.jsx";
import App from "./App.jsx";

function NavBar() {
    const [page, setPage] = useState("home");
    return (
        <div>
            <>
                <div className="Nav-Bar">
                    <h1 onClick={() => setPage("home")}>Study</h1>
                    <h1 onClick={() => setPage("add")}>Add FlashCards</h1>
                </div>


                {page === "home" && <App />}
                {page === "add" && <Add />}
            </>
        </div>
    );
}

export default NavBar;