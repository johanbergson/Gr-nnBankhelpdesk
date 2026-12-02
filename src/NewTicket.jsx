import { useState } from "react";


// Komponent for å registrere en ny supportsak
function NewTicket({ onAddTicket }) {
    const [navn, setNavn] = useState("");
    const [tittel, setTittel] = useState("");
    const [beskrivelse, setBeskrivelse] = useState("");
    const [prioritet, setPrioritet] = useState("");
    function handleSubmit(e) {
    e.preventDefault();

    const nySak = {
        id: Date.now(),
        navn: navn,
        tittel: tittel,
        beskrivelse: beskrivelse,
        status: "Åpen",
        prioritet: prioritet
    };

    onAddTicket(nySak);
}
    return (
        <div>
            <h2>Registrer ny supportsak</h2>

            <form onSubmit={handleSubmit}>
                <label>Navn:</label>
                <input
    type="text"
    value={navn}
    onChange={(e) => setNavn(e.target.value)}
/>

                <label>Tittel:</label>
                <input
    type="text"
    value={tittel}
    onChange={(e) => setTittel(e.target.value)}
/>

                <label>Beskrivelse:</label>
                <textarea
    value={beskrivelse}
    onChange={(e) => setBeskrivelse(e.target.value)}
/>

                <label>Prioritet:</label>
                <select
    value={prioritet}
    onChange={(e) => setPrioritet(e.target.value)}
>
                    <option>Lav</option>
                    <option>Normal</option>
                    <option>Høy</option>
                </select>
                <button>Registrer sak</button>
            </form>
        </div>
    );
}

export default NewTicket;