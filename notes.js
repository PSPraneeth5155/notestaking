const express = require('express');
const router = express.Router();
const Note = require('../models/Note');


// Get all notes
router.get('/', async (req, res) => {
try {
const notes = await Note.find().sort({ createdAt: -1 });
res.json(notes);
} catch (err) {
res.status(500).json({ error: 'Server error' });
}
});


// Get single note
router.get('/:id', async (req, res) => {
try {
const note = await Note.findById(req.params.id);
if (!note) return res.status(404).json({ error: 'Note not found' });
res.json(note);
} catch (err) {
res.status(400).json({ error: 'Invalid id' });
}
});


// Create note
router.post('/', async (req, res) => {
try {
const { title, body } = req.body;
const note = new Note({ title, body });
await note.save();
res.status(201).json(note);
} catch (err) {
res.status(400).json({ error: 'Bad request' });
}
});


// Update note
router.put('/:id', async (req, res) => {
try {
const { title, body } = req.body;
const note = await Note.findByIdAndUpdate(
req.params.id,
{ title, body, updatedAt: Date.now() },
{ new: true }
);
if (!note) return res.status(404).json({ error: 'Note not found' });
res.json(note);
} catch (err) {
res.status(400).json({ error: 'Invalid id' });
}
});


// Delete note
router.delete('/:id', async (req, res) => {
try {
const note = await Note.findByIdAndDelete(req.params.id);
if (!note) return res.status(404).json({ error: 'Note not found' });
res.json({ message: 'Deleted' });
} catch (err) {
res.status(400).json({ error: 'Invalid id' });
}
});


module.exports = router;