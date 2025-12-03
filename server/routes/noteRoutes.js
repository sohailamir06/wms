const express = require('express');
const router = express.Router();
const {
    getNotes,
    createNote,
    updateNote,
    deleteNote,
    uploadFile,
} = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(protect, getNotes).post(protect, createNote);
router.post('/upload', protect, upload.single('file'), uploadFile);
router.route('/:id').put(protect, updateNote).delete(protect, deleteNote);

module.exports = router;
