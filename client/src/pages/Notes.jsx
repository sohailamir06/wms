import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import noteService from '../services/noteService';
import NoteForm from '../components/notes/NoteForm';
import NoteItem from '../components/notes/NoteItem';
import toast from 'react-hot-toast';

const Notes = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: notes, isLoading, isError, error } = useQuery({
        queryKey: ['notes'],
        queryFn: () => noteService.getNotes(user.token),
    });

    const addNoteMutation = useMutation({
        mutationFn: (newNote) => noteService.createNote(newNote, user.token),
        onSuccess: () => {
            queryClient.invalidateQueries(['notes']);
            toast.success('Note added');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message);
        },
    });

    const deleteNoteMutation = useMutation({
        mutationFn: (id) => noteService.deleteNote(id, user.token),
        onSuccess: () => {
            queryClient.invalidateQueries(['notes']);
            toast.success('Note deleted');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message);
        },
    });

    if (isLoading) return <div className="text-center">Loading notes...</div>;
    if (isError) return <div className="text-center text-red-500">Error: {error.message}</div>;

    return (
        <div>
            <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">My Notes</h1>
            <NoteForm onAdd={addNoteMutation.mutate} />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {notes.length > 0 ? (
                    notes.map((note) => (
                        <NoteItem
                            key={note._id}
                            note={note}
                            onDelete={deleteNoteMutation.mutate}
                        />
                    ))
                ) : (
                    <p className="text-gray-600 dark:text-gray-400">No notes found. Add one!</p>
                )}
            </div>
        </div>
    );
};

export default Notes;
