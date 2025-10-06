import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCartStore } from '../store/useStore';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCartStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success('Added to cart!');
  };

  return (
    <Link to={`/product/${product._id}`} className="card group">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.images?.[0]?.url || '/placeholder.jpg'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            <Star size={16} className="fill-black" />
            <span className="ml-1 text-sm">{product.ratings?.toFixed(1) || '0.0'}</span>
          </div>
          <span className="text-sm text-gray-500 ml-2">
            ({product.numOfReviews || 0} reviews)
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold">${product.price?.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="bg-black text-white p-2 hover:bg-gray-800 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
        {product.stock <= 0 && (
          <div className="mt-2 text-red-600 text-sm font-medium">Out of Stock</div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
