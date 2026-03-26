import { useState, useEffect } from 'react';
import axios from 'axios';
import ContactList from './components/ContactList';

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const api = axios.create({
    baseURL: '/api/contacts',
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/');
      setContacts(res.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (id) => {
    try {
      await api.delete(`/${id}`);
      setContacts(contacts.filter((c) => c._id !== id));
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  const addOrUpdateContact = async (contact, id = null) => {
    try {
      if (id) {
        const res = await api.put(`/${id}`, contact);
        setContacts(contacts.map((c) => (c._id === id ? res.data : c)));
      } else {
        const res = await api.post('/', contact);
        setContacts([res.data, ...contacts]);
      }
    } catch (error) {
      console.error('Error saving contact:', error);
      throw error;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Contact Manager</h1>
        <p>Manage your connections seamlessly</p>
      </header>
      <main>
        {loading ? (
          <div className="loading">Loading contacts...</div>
        ) : (
          <ContactList 
            contacts={contacts} 
            onDelete={deleteContact} 
            onSave={addOrUpdateContact} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
