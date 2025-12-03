const asyncHandler = require('express-async-handler');
const Note = require('../models/Note');

// @desc    Get notes
// @route   GET /api/notes
// @access  Private
const getNotes = asyncHandler(async (req, res) => {
    const notes = await Note.find({ user: req.user.id }).sort({ isPinned: -1, updatedAt: -1 });
    res.status(200).json(notes);
});

// @desc    Create note
// @route   POST /api/notes
// @access  Private
const createNote = asyncHandler(async (req, res) => {
    if (!req.body.title || !req.body.content) {
        res.status(400);
        throw new Error('Please add a title and content');
    }

    const note = await Note.create({
        user: req.user.id,
        title: req.body.title,
        content: req.body.content,
        tags: req.body.tags,
        isPinned: req.body.isPinned,
    });

    const io = req.app.get('io');
    io.to(req.user.id).emit('notification', `New note created: ${note.title}`);

    res.status(200).json(note);
});

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id);

    if (!note) {
        res.status(404);
        throw new Error('Note not found');
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    // Make sure the logged in user matches the note user
    if (note.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });

    res.status(200).json(updatedNote);
});

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id);

    if (!note) {
        res.status(404);
        throw new Error('Note not found');
    }

    // Check for user
    if (!req.user) {
        res.status(401);
        throw new Error('User not found');
    }

    // Make sure the logged in user matches the note user
    if (note.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await note.deleteOne();

    res.status(200).json({ id: req.params.id });
});

// @desc    Upload file
// @route   POST /api/notes/upload
// @access  Private
const uploadFile = asyncHandler(async (req, res) => {
    res.send(`/${req.file.path.replace(/\\/g, '/')}`);
});

module.exports = {
    getNotes,
    createNote,
    updateNote,
    deleteNote,
    uploadFile,
};
