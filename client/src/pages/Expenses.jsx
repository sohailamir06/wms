import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import expenseService from '../services/expenseService';
import toast from 'react-hot-toast';
import { FaTrash } from 'react-icons/fa';

const Expenses = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [description, setDescription] = useState('');

    const { data: expenses, isLoading, isError, error } = useQuery({
        queryKey: ['expenses'],
        queryFn: () => expenseService.getExpenses(user.token),
    });

    const addExpenseMutation = useMutation({
        mutationFn: (newExpense) => expenseService.createExpense(newExpense, user.token),
        onSuccess: () => {
            queryClient.invalidateQueries(['expenses']);
            toast.success('Expense added');
            setAmount('');
            setDescription('');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message);
        },
    });

    const deleteExpenseMutation = useMutation({
        mutationFn: (id) => expenseService.deleteExpense(id, user.token),
        onSuccess: () => {
            queryClient.invalidateQueries(['expenses']);
            toast.success('Expense deleted');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message);
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount || !description) return;
        addExpenseMutation.mutate({ amount: Number(amount), category, description });
    };

    if (isLoading) return <div className="text-center">Loading expenses...</div>;
    if (isError) return <div className="text-center text-red-500">Error: {error.message}</div>;

    const totalExpenses = expenses?.reduce((acc, curr) => acc + curr.amount, 0) || 0;

    return (
        <div>
            <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">Expenses</h1>

            <div className="p-4 mb-6 bg-blue-100 rounded dark:bg-blue-900">
                <h2 className="text-xl font-bold text-blue-800 dark:text-blue-200">Total Spent: ${totalExpenses.toFixed(2)}</h2>
            </div>

            <form onSubmit={handleSubmit} className="p-4 mb-6 bg-white rounded shadow dark:bg-gray-800">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                        <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:shadow-outline"
                            placeholder="0.00"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:shadow-outline"
                        >
                            <option value="Food">Food</option>
                            <option value="Transport">Transport</option>
                            <option value="Utilities">Utilities</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Health">Health</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">Description</label>
                        <input
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:shadow-outline"
                            placeholder="Description"
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    className="mt-4 px-4 py-2 font-bold text-white bg-primary-500 rounded hover:bg-primary-700 focus:outline-none focus:shadow-outline"
                >
                    Add Expense
                </button>
            </form>

            <div className="overflow-x-auto bg-white rounded shadow dark:bg-gray-800">
                <table className="w-full table-auto">
                    <thead>
                        <tr className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-200 uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">Date</th>
                            <th className="py-3 px-6 text-left">Category</th>
                            <th className="py-3 px-6 text-left">Description</th>
                            <th className="py-3 px-6 text-right">Amount</th>
                            <th className="py-3 px-6 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 dark:text-gray-200 text-sm font-light">
                        {expenses.map((expense) => (
                            <tr key={expense._id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600">
                                <td className="py-3 px-6 text-left whitespace-nowrap">
                                    {new Date(expense.date).toLocaleDateString()}
                                </td>
                                <td className="py-3 px-6 text-left">{expense.category}</td>
                                <td className="py-3 px-6 text-left">{expense.description}</td>
                                <td className="py-3 px-6 text-right">${expense.amount.toFixed(2)}</td>
                                <td className="py-3 px-6 text-center">
                                    <button
                                        onClick={() => deleteExpenseMutation.mutate(expense._id)}
                                        className="text-red-500 hover:text-red-700 transform hover:scale-110"
                                    >
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Expenses;
