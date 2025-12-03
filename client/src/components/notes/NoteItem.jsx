import { FaTrash, FaThumbtack } from 'react-icons/fa';
import DOMPurify from 'dompurify';

const NoteItem = ({ note, onDelete }) => {
    const cleanHTML = DOMPurify.sanitize(note.content || '');

    return (
        <div className="relative p-4 bg-white rounded shadow dark:bg-gray-800">
            {note.isPinned && (
                <FaThumbtack className="absolute top-2 right-2 text-primary-500" />
            )}
            <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">{note.title}</h3>
            <div className="mb-4 text-gray-700 dark:text-gray-300 prose max-w-none" dangerouslySetInnerHTML={{ __html: cleanHTML }} />
            <div className="flex justify-end">
                <button
                    onClick={() => onDelete(note._id)}
                    className="text-red-500 hover:text-red-700"
                >
                    <FaTrash />
                </button>
            </div>
            <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {new Date(note.createdAt).toLocaleDateString()}
            </div>
        </div>
    );
};

export default NoteItem;
