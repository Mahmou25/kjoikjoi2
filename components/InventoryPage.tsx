import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import type { Product } from '../types';
import { AddIcon, EditIcon, DeleteIcon, SaveIcon, CancelIcon } from './icons/Icons';

const InventoryPage: React.FC = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useData();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [formState, setFormState] = useState<Omit<Product, 'id'>>({
        name: '',
        stock: 0,
        price: 0,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: name === 'stock' || name === 'price' ? parseFloat(value) || 0 : value }));
    };
    
    const resetForm = () => {
        setIsAdding(false);
        setEditingId(null);
        setFormState({ name: '', stock: 0, price: 0 });
    }

    const handleAddNew = () => {
        if(formState.name.trim() && formState.price > 0){
            addProduct(formState);
            resetForm();
        }
    };
    
    const handleEdit = (product: Product) => {
        setEditingId(product.id);
        setFormState({ name: product.name, stock: product.stock, price: product.price });
    };

    const handleUpdate = () => {
        if(editingId){
            updateProduct({ ...formState, id: editingId });
            resetForm();
        }
    };


    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-white">إدارة المخزون</h2>
                {!isAdding && !editingId && (
                    <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        <AddIcon />
                        إضافة منتج جديد
                    </button>
                )}
            </div>

            {(isAdding || editingId) && (
                <div className="bg-gray-800 p-6 rounded-lg mb-6 shadow-lg">
                    <h3 className="text-xl font-semibold mb-4">{isAdding ? 'منتج جديد' : 'تعديل المنتج'}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input type="text" name="name" placeholder="اسم المنتج" value={formState.name} onChange={handleInputChange} className="p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
                        <input type="number" name="stock" placeholder="الكمية" value={formState.stock} onChange={handleInputChange} className="p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
                        <input type="number" name="price" placeholder="السعر" value={formState.price} onChange={handleInputChange} className="p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
                    </div>
                     <div className="mt-4 flex gap-4">
                        <button onClick={isAdding ? handleAddNew : handleUpdate} className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition-colors">
                            <SaveIcon />
                            {isAdding ? 'إضافة' : 'حفظ التعديلات'}
                        </button>
                        <button onClick={resetForm} className="flex items-center gap-2 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded transition-colors">
                            <CancelIcon/>
                            إلغاء
                        </button>
                    </div>
                </div>
            )}

            <div className="bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-700">
                        <tr>
                            <th className="py-3 px-4 text-right text-sm font-semibold text-gray-300">المنتج</th>
                            <th className="py-3 px-4 text-right text-sm font-semibold text-gray-300">الكمية المتوفرة</th>
                            <th className="py-3 px-4 text-right text-sm font-semibold text-gray-300">السعر</th>
                            <th className="py-3 px-4 text-center text-sm font-semibold text-gray-300">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {products.map(product => (
                            <tr key={product.id} className="hover:bg-gray-700/50">
                                <td className="py-3 px-4 text-white">
                                    {product.name}
                                </td>
                                <td className={`py-3 px-4 font-semibold ${product.stock > 5 ? 'text-green-400' : 'text-yellow-400'} ${product.stock === 0 ? 'text-red-500' : ''}`}>{product.stock}</td>
                                <td className="py-3 px-4 text-cyan-400">{product.price.toFixed(2)} ريال</td>
                                <td className="py-3 px-4 text-center">
                                    <button onClick={() => handleEdit(product)} className="text-yellow-400 hover:text-yellow-300 p-2"><EditIcon /></button>
                                    <button onClick={() => deleteProduct(product.id)} className="text-red-500 hover:text-red-400 p-2"><DeleteIcon /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InventoryPage;