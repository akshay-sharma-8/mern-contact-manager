import { useState } from 'react';
import ContactForm from './ContactForm';

const ContactList = ({ contacts, onDelete, onSave }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const handleSave = async (contact, id) => {
    await onSave(contact, id);
    setIsAdding(false);
    setEditingContact(null);
  };

  const cancelEdit = () => {
    setIsAdding(false);
    setEditingContact(null);
  };

  return (
    <div className="contacts-container">
      {isAdding || editingContact ? (
        <div className="glass-panel" style={{ marginBottom: '2rem', animation: 'fadeInDown 0.3s ease' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>
            {editingContact ? 'Edit Contact' : 'Create New Contact'}
          </h2>
          <ContactForm 
            initialData={editingContact} 
            onSave={handleSave} 
            onCancel={cancelEdit} 
          />
        </div>
      ) : (
        <div className="contacts-header">
          <h2>Your Contacts ({contacts.length})</h2>
          <button className="btn btn-primary" onClick={() => setIsAdding(true)}>
            + Add Contact
          </button>
        </div>
      )}

      {contacts.length === 0 && !isAdding && !editingContact && (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📇</div>
          <h3>No contacts found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Get started by adding your first contact!
          </p>
        </div>
      )}

      <div className="contact-grid">
        {contacts.map((contact, index) => (
          <div 
            className="contact-card" 
            key={contact._id} 
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="contact-card-header">
              <div className="contact-avatar">
                {contact.name.charAt(0).toUpperCase()}
              </div>
            </div>
            <div className="contact-info">
              <h3>{contact.name}</h3>
              <p>📧 {contact.email}</p>
              {contact.phone && <p>📱 {contact.phone}</p>}
              {contact.address && <p>📍 {contact.address}</p>}
            </div>
            <div className="contact-actions">
              <button 
                className="btn btn-edit" 
                onClick={() => setEditingContact(contact)}
              >
                Edit
              </button>
              <button 
                className="btn btn-danger" 
                onClick={() => {
                  if(window.confirm('Are you sure you want to delete this contact?')) {
                    onDelete(contact._id);
                  }
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;
