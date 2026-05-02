import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ShoppingCart } from 'lucide-react';
import { addToCart } from '@/redux/slices/cartSlice';
import { formatPrice, truncate } from '@/utils/helpers';
import StarRating from '@/components/common/StarRating';

const ProductCard = memo(function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <div className="card flex flex-col overflow-hidden group">
      <Link to={`/product/${product.id}`} className="relative overflow-hidden bg-white p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1 gap-2">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-sm hover:text-amazon-blue dark:hover:text-amazon-yellow line-clamp-2">
            {product.title}
          </h3>
        </Link>
        <StarRating rate={product.rating.rate} count={product.rating.count} />
        <p className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</p>
        <p className="text-xs text-green-600 dark:text-green-400">FREE Delivery</p>
        <button
          onClick={() => dispatch(addToCart(product))}
          className="btn-primary mt-auto flex items-center justify-center gap-2 text-sm"
        >
          <ShoppingCart className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </div>
  );
});

export default ProductCard;
