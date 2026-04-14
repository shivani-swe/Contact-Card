import ContactCard from './ContactCard';

const ContactList = ({ contacts }) => {
  return (
    <div className="contact-list">
      {contacts.length > 0 ? (
        contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))
      ) : (
        <p className="no-results">No contacts found matching your search.</p>
      )}
    </div>
  );
};

export default ContactList;
