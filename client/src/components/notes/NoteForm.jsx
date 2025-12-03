import { useState } from 'react';
import 'react-quill/dist/quill.snow.css';

let ReactQuill;
try {
    ReactQuill = require('react-quill');
} catch (err) {
    ReactQuill = null;
}

const NoteForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // strip HTML tags to check if content is empty
        const textOnly = content.replace(/<[^>]+>/g, '').trim();
        if (!title || !textOnly) return;
        onAdd({ title, content });
        setTitle('');
        setContent('');
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 mb-6 bg-white rounded shadow dark:bg-gray-800">
            <div className="mb-4">
                <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:shadow-outline"
                    placeholder="Note Title"
                />
            </div>
            <div className="mb-4">
                <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">Content</label>
                {ReactQuill ? (
                    <ReactQuill theme="snow" value={content} onChange={setContent} />
                ) : (
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:shadow-outline"
                        placeholder="Note Content"
                        rows="5"
                    ></textarea>
                )}
            </div>
            <button
                type="submit"
                className="px-4 py-2 font-bold text-white bg-primary-500 rounded hover:bg-primary-700 focus:outline-none focus:shadow-outline"
            >
                Add Note
            </button>
        </form>
    );
};

export default NoteForm;
