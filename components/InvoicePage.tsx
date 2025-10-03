import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import type { Product } from '../types';
import { AddIcon, DeleteIcon } from './icons/Icons';

interface CartItem extends Product {
    quantity: number;
}

const InvoicePage: React.FC = () => {
    const { products, addInvoice } = useData();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [notification, setNotification] = useState('');

    const handleAddToCart = (product: Product) => {
        if (product.stock <= 0) return;

        setCart(currentCart => {
            const existingItem = currentCart.find(item => item.id === product.id);
            if (existingItem) {
                if (existingItem.quantity < product.stock) {
                    return currentCart.map(item => 
                        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                    );
                }
                return currentCart;
            } else {
                return [...currentCart, { ...product, quantity: 1 }];
            }
        });
        setSearchTerm(''); // Clear search after adding
    };

    const handleUpdateQuantity = (productId: string, newQuantity: number) => {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        if (newQuantity > 0 && newQuantity <= product.stock) {
            setCart(cart.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
        } else if (newQuantity <= 0) {
            handleRemoveFromCart(productId);
        }
    };
    
    const handleRemoveFromCart = (productId: string) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    const handleCreateInvoice = () => {
        if (cart.length === 0) return;
        const invoiceItems = cart.map(item => ({ productId: item.id, quantity: item.quantity }));
        addInvoice(invoiceItems);
        setCart([]);
        setNotification('تم إنشاء الفاتورة وخصم الكمية من المخزون بنجاح!');
        setTimeout(() => setNotification(''), 4000);
    };

    const total = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cart]);

    const filteredProducts = useMemo(() => {
        if (!searchTerm) return [];
        return products.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) && product.stock > 0
        ).slice(0, 5); // Limit results to 5
    }, [products, searchTerm]);

    return (
        <div className="container mx-auto">
            {notification && (
                <div className="fixed top-20 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl animate-pulse">
                    {notification}
                </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left side: Invoice Items */}
                <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-white mb-4">الفاتورة الحالية</h2>
                    <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                        {cart.length === 0 ? (
                            <p className="text-gray-400 text-center py-8">الفاتورة فارغة. ابحث عن منتج لإضافته.</p>
                        ) : (
                            cart.map(item => (
                                <div key={item.id} className="flex items-center justify-between bg-gray-700 p-3 rounded-md">
                                    <div className="flex-1">
                                        <p className="font-semibold text-white">{item.name}</p>
                                        <p className="text-sm text-gray-400">{item.price.toFixed(2)} ريال</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value) || 0)}
                                            min="1"
                                            max={item.stock}
                                            className="w-16 p-1 bg-gray-800 border border-gray-600 rounded text-center"
                                        />
                                        <p className="w-24 text-cyan-400 font-semibold text-right">{(item.price * item.quantity).toFixed(2)} ريال</p>
                                        <button onClick={() => handleRemoveFromCart(item.id)} className="text-red-500 hover:text-red-400"><DeleteIcon /></button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    {cart.length > 0 && (
                        <div className="mt-6 border-t border-gray-700 pt-4 flex justify-end items-center">
                             <span className="text-lg font-semibold text-gray-300">الإجمالي:</span>
                             <span className="text-2xl font-bold text-cyan-400 mr-4">{total.toFixed(2)} ريال</span>
                        </div>
                    )}
                </div>

                {/* Right side: Add Products */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                         <h3 className="text-xl font-semibold mb-4 text-white">إضافة منتج للفاتورة</h3>
                         <div className="relative">
                            <input
                                type="text"
                                placeholder="ابحث عن منتج..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                            {filteredProducts.length > 0 && (
                                <ul className="absolute z-10 w-full mt-1 bg-gray-700 border border-gray-600 rounded-lg shadow-lg max-h-60 overflow-auto">
                                    {filteredProducts.map(p => (
                                        <li
                                            key={p.id}
                                            onClick={() => handleAddToCart(p)}
                                            className="p-3 hover:bg-cyan-600 cursor-pointer flex justify-between items-center"
                                        >
                                            <span>{p.name}</span>
                                            <span className="text-sm text-gray-400">الكمية: {p.stock}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                         </div>
                    </div>
                     <button 
                        onClick={handleCreateInvoice} 
                        disabled={cart.length === 0}
                        className="w-full mt-6 bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors enabled:hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        <AddIcon />
                        إصدار الفاتورة والبيع
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InvoicePage;