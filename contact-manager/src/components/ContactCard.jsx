const ContactCard = ({ contact }) => {
    // Generates a professional avatar if one isn't provided
    const placeholderImage = `https://ui-avatars.com/api/?name=${contact.name}&background=6366f1&color=fff`;

    return (
        <div className='contact-card'>
            <div className="card-header">
                <img
                    src={contact.avatar || placeholderImage}
                    alt={contact.name}
                    className="card-avatar"
                />
                <div className="header-text">
                    <h3>{contact.name}</h3>
                    <p className='job-title'>{contact.company}</p>
                </div>
            </div>
            <div className="card-body">
                <div className="info-item">
                    <strong>📞</strong> {contact.phone}
                </div>
                <div className="info-item">
                    <strong>✉️</strong> {contact.email}
                </div>
                <p className="bio-text">{contact.bio}</p>
            </div>
        </div>
    );
};

export default ContactCard;