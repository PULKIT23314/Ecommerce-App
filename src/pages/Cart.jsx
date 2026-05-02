import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '@/redux/slices/cartSlice';
import { formatPrice } from '@/utils/helpers';
import CartItem from '@/components/cart/CartItem';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-20 h-20 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => <CartItem key={item.id} item={item} />)}
          <button onClick={() => dispatch(clearCart())} className="text-red-500 hover:text-red-700 text-sm font-medium">
            Clear Cart
          </button>
        </div>
        <div className="card p-6 h-fit sticky top-20">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Items ({count})</span><span>{formatPrice(total)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className="text-green-600">FREE</span></div>
            <hr className="dark:border-gray-600" />
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
          <button className="btn-primary w-full mt-6 py-3">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}
