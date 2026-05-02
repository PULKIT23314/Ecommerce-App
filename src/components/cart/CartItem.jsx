import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '@/redux/slices/cartSlice';
import { formatPrice } from '@/utils/helpers';
import { Trash2 } from 'lucide-react';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  return (
    <div className="flex gap-4 p-4 card">
      <img src={item.image} alt={item.title} className="w-24 h-24 object-contain bg-white rounded-lg p-2" />
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm line-clamp-2">{item.title}</h3>
        <p className="text-lg font-bold mt-1">{formatPrice(item.price)}</p>
        <div className="flex items-center gap-3 mt-2">
          <select
            value={item.quantity}
            onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
            className="input-field w-20 text-sm py-1"
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>Qty: {n}</option>
            ))}
          </select>
          <button onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500 hover:text-red-700">
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
      <p className="font-bold text-lg shrink-0">{formatPrice(item.price * item.quantity)}</p>
    </div>
  );
}
