import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/slices/cartSlice';
import { fetchProductById } from '@/services/api';
import { formatPrice } from '@/utils/helpers';
import StarRating from '@/components/common/StarRating';
import Loader from '@/components/common/Loader';
import ErrorMessage from '@/components/common/ErrorMessage';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then(setProduct)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return <ErrorMessage message="Product not found" />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-amazon-blue dark:text-amazon-yellow hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to results
      </button>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-white rounded-xl p-8 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
        </div>
        <div className="space-y-4">
          <p className="text-sm text-amazon-blue dark:text-amazon-yellow uppercase font-medium">{product.category}</p>
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <StarRating rate={product.rating.rate} count={product.rating.count} />
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</p>
          <p className="text-sm text-green-600 dark:text-green-400 font-medium">✓ In Stock · FREE Delivery</p>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{product.description}</p>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-lg"
          >
            <ShoppingCart className="w-5 h-5" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
