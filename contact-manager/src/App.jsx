import { useState } from "react";
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

function App() {
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const addContact = (newContact) => {
        setContacts([...contacts, { ...newContact, id: Date.now() }]);
    };

    const filteredContacts = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="app-container">
            <h1>Contact Manager</h1>
            <input
                type="text"
                placeholder="Search by name or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-bar"
            />
            <ContactForm onAddContact={addContact} />
            <ContactList contacts={filteredContacts} />
        </div>
    );
}

export default App;