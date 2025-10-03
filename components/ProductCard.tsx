import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSell: (productId: string, productName: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSell }) => {
  const hasStock = product.stock > 0;

  return (
    <div
      className={`relative bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 flex flex-col justify-between p-4 ${
        hasStock ? 'cursor-pointer hover:shadow-cyan-500/50' : 'opacity-50 cursor-not-allowed'
      }`}
      onClick={() => hasStock && onSell(product.id, product.name)}
      style={{ minHeight: '150px' }}
    >
      <div>
        <h3 className="text-xl font-bold text-white mb-4 break-words">{product.name}</h3>
      </div>
      <div className="mt-2 flex justify-between items-center text-lg">
        <p className="text-gray-400">
          الكمية: <span className={`font-bold ${hasStock ? 'text-green-400' : 'text-red-400'}`}>{product.stock}</span>
        </p>
        <span className="text-cyan-400 font-bold">{product.price} ريال</span>
      </div>
       {!hasStock && (
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded-lg">
            <span className="text-white text-lg font-bold bg-red-600 px-4 py-2 rounded">نفذت الكمية</span>
        </div>
       )}
    </div>
  );
};

export default ProductCard;