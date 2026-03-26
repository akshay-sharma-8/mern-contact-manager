const router = require('express').Router();
const Contact = require('../models/Contact');

// GET all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// ADD new contact
router.post('/', async (req, res) => {
  try {
    const newContact = new Contact({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
    });
    await newContact.save();
    res.json(newContact);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// DELETE contact
router.delete('/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json('Contact deleted.');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

// UPDATE contact
router.put('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json('Contact not found');

    contact.name = req.body.name || contact.name;
    contact.email = req.body.email || contact.email;
    contact.phone = req.body.phone || contact.phone;
    contact.address = req.body.address || contact.address;

    await contact.save();
    res.json(contact);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

module.exports = router;
