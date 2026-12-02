
import { useState } from "react";
import NewTicket from "./NewTicket";

// Eksempel på supportsaker
const saker = [
    {
        id: 1,
        tittel: "PC starter ikke",
        status: "Åpen",
        prioritet: "Høy",
        navn: "Ola",
        beskrivelse: "PC-en starter ikke"
    },
    {
        id: 2,
        tittel: "Problemer med internett",
        status: "Under behandling",
        prioritet: "Normal",
        navn: "Kari",
        beskrivelse: "Internett fungerer ikke"
    },
    {
        id: 3,
        tittel: "Kan ikke logge inn",
        status: "Lukket",
        prioritet: "Lav",
        navn: "Per",
        beskrivelse: "Får ikke logget inn"
    }
];

// Viser alle supportsakene
function TicketList() {
    const [tickets, setTickets] = useState(saker);

    // Holder styr på hvilken supportsak som redigeres
    const [editingTicket, setEditingTicket] = useState(null);

    // Legger til en ny supportsak
    function addTicket(nySak) {
        setTickets([...tickets, nySak]);
    }

    // Oppdaterer en eksisterende supportsak
    function updateTicket(updatedTicket) {
        setTickets(tickets.map((sak) =>
            sak.id === updatedTicket.id
                ? updatedTicket
                : sak
        ));

        setEditingTicket(null);
    }

    // Lukker en supportsak
    function closeTicket(id) {
        setTickets(tickets.map((sak) =>
            sak.id === id
                ? { ...sak, status: "Lukket" }
                : sak
        ));
    }

    return (
        <div>
            <h2>Registrerte supportsaker</h2>

            {/* Redigeringsskjema vises bare når en sak er valgt */}
            {editingTicket && (
                <div>
                    <h2>Rediger supportsak</h2>

                    <label>Tittel:</label>
                    <input
                        type="text"
                        value={editingTicket.tittel || ""}
                        onChange={(e) => setEditingTicket({
                            ...editingTicket,
                            tittel: e.target.value
                        })}
                    />

                    <label>Beskrivelse:</label>
                    <textarea
                        value={editingTicket.beskrivelse || ""}
                        onChange={(e) => setEditingTicket({
                            ...editingTicket,
                            beskrivelse: e.target.value
                        })}
                    />

                    <label>Prioritet:</label>
                    <select
                        value={editingTicket.prioritet}
                        onChange={(e) => setEditingTicket({
                            ...editingTicket,
                            prioritet: e.target.value
                        })}
                    >
                        <option value="Lav">Lav</option>
                        <option value="Normal">Normal</option>
                        <option value="Høy">Høy</option>
                    </select>

                    <button onClick={() => updateTicket(editingTicket)}>
                        Lagre endringer
                    </button>

                    <button onClick={() => setEditingTicket(null)}>
                        Avbryt
                    </button>
                </div>
            )}

            {/* Viser alle supportsakene */}
            {tickets.map((sak) => (
                <div key={sak.id} className="sak">
                    <h3>{sak.tittel}</h3>
                    <p>Status: {sak.status}</p>
                    <p>Prioritet: {sak.prioritet}</p>
                    <p>Registrert av: {sak.navn}</p>
                    <p>Beskrivelse: {sak.beskrivelse}</p>

                    <button onClick={() => setEditingTicket(sak)}>
                        Rediger sak
                    </button>

                    <button onClick={() => closeTicket(sak.id)}>
                        Lukk sak
                    </button>
                </div>
            ))}

            {/* Skjema for å registrere nye saker */}
            <NewTicket onAddTicket={addTicket} />
        </div>
    );
}

export default TicketList;
