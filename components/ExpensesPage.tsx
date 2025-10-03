
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { AddIcon, DeleteIcon } from './icons/Icons';

const ExpensesPage: React.FC = () => {
    const { expenses, addExpense, deleteExpense } = useData();
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (description.trim() && parseFloat(amount) > 0) {
            addExpense({ description, amount: parseFloat(amount) });
            setDescription('');
            setAmount('');
        }
    };

    return (
        <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">إدارة المصروفات</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-semibold mb-4">إضافة مصروف جديد</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-400 mb-1">الوصف</label>
                                <input
                                    id="description"
                                    type="text"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="مثال: فاتورة إنترنت"
                                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="amount" className="block text-sm font-medium text-gray-400 mb-1">المبلغ</label>
                                <input
                                    id="amount"
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    required
                                />
                            </div>
                            <button type="submit" className="w-full flex justify-center items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                                <AddIcon/>
                                إضافة
                            </button>
                        </form>
                    </div>
                     <div className="bg-gray-800 p-6 rounded-lg shadow-lg mt-6">
                        <h3 className="text-xl font-semibold mb-2">إجمالي المصروفات</h3>
                        <p className="text-4xl font-bold text-red-400">{totalExpenses.toFixed(2)} ريال</p>
                    </div>
                </div>

                <div className="md:col-span-2 bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <table className="min-w-full">
                        <thead className="bg-gray-700">
                            <tr>
                                <th className="py-3 px-4 text-right text-sm font-semibold text-gray-300">التاريخ</th>
                                <th className="py-3 px-4 text-right text-sm font-semibold text-gray-300">الوصف</th>
                                <th className="py-3 px-4 text-right text-sm font-semibold text-gray-300">المبلغ</th>
                                <th className="py-3 px-4 text-center text-sm font-semibold text-gray-300">إجراء</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {expenses.map(expense => (
                                <tr key={expense.id} className="hover:bg-gray-700/50">
                                    <td className="py-3 px-4 text-gray-400">{new Date(expense.date).toLocaleDateString('ar-EG')}</td>
                                    <td className="py-3 px-4 text-white">{expense.description}</td>
                                    <td className="py-3 px-4 text-red-400 font-semibold">{expense.amount.toFixed(2)} ريال</td>
                                    <td className="py-3 px-4 text-center">
                                        <button onClick={() => deleteExpense(expense.id)} className="text-red-500 hover:text-red-400 p-2"><DeleteIcon/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ExpensesPage;
