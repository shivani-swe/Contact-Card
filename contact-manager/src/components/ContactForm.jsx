import { useState } from 'react';

const ContactForm = ({ onAddContact }) => {
    const initialState = {
        name: '',
        company: '',
        phone: '',
        email: '',
        bio: '',
        avatar: ''
    };

    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddContact(formData);
        setFormData(initialState); 
    };

    return (
        <section className="form-container">
            <form onSubmit={handleSubmit} className='contact-form'>
                <h2>Add new contact</h2>
                <div className="input-grid">
                    <input type="text" name='name' placeholder='Full Name' value={formData.name} onChange={handleChange} required />
                    <input type="text" name="company" placeholder="Job Title / Company" value={formData.company} onChange={handleChange} required />
                    <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                    <input type="url" name="avatar" placeholder="Avatar URL (Optional)" value={formData.avatar} onChange={handleChange} />
                    <textarea name='bio' placeholder='Short Bio' value={formData.bio} onChange={handleChange} rows='3'></textarea>
                </div>
                <button type='submit' className='btn-add'>Add Contact Card</button>
            </form>
        </section>
    );
};

export default ContactForm;