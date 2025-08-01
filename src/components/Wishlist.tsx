import React from 'react';
import { X, ShoppingCart, Heart } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';

interface WishlistProps {
  isOpen: boolean;
  onClose: () => void;
}

const Wishlist: React.FC<WishlistProps> = ({ isOpen, onClose }) => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (productId: number) => {
    const product = wishlist.find(p => p.id === productId);
    if (product) {
      addToCart(product);
      removeFromWishlist(productId);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-end z-50">
      <div className="bg-white h-full w-full max-w-md overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Wishlist</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Heart className="w-16 h-16 mb-4" />
            <p>Your wishlist is empty</p>
          </div>
        ) : (
          <div className="p-4">
            {wishlist.map((product) => (
              <div key={product.id} className="flex items-center py-4 border-b last:border-b-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="ml-4 flex-1">
                  <h3 className="font-medium text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <p className="font-semibold text-gray-900">${product.price}</p>
                </div>
                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;