
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import ProductCard from './ProductCard';

const SalesPage: React.FC = () => {
  const { products, sellProduct } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState('');

  const handleSell = (productId: string, productName: string) => {
    sellProduct(productId);
    setNotification(`تم بيع قطعة من '${productName}' بنجاح.`);
    setTimeout(() => setNotification(''), 3000);
  };
  
  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return products;
    }
    return products.filter(product =>
      product.name.toLowerCase().startsWith(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  return (
    <div className="container mx-auto">
      {notification && (
        <div className="fixed top-20 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl animate-pulse">
          {notification}
        </div>
      )}
      <div className="mb-8">
        <input
          type="text"
          placeholder="ابحث عن منتج بالاسم..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onSell={handleSell} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
         <div className="text-center col-span-full py-16">
            <p className="text-gray-400 text-xl">لا توجد منتجات تطابق بحثك.</p>
        </div>
      )}
    </div>
  );
};

export default SalesPage;
