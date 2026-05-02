import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, LogOut, Sun, Moon, Search, Menu, X } from 'lucide-react';
import { logout } from '@/redux/slices/authSlice';
import { setSearchQuery } from '@/redux/slices/productSlice';
import { toggleDarkMode } from '@/redux/slices/uiSlice';
import { useState } from 'react';

export default function Navbar() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((s) => s.auth);
  const cartCount = useSelector((s) => s.cart.items.reduce((t, i) => t + i.quantity, 0));
  const darkMode = useSelector((s) => s.ui.darkMode);
  const searchQuery = useSelector((s) => s.products.searchQuery);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="bg-amazon dark:bg-amazon sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-16 gap-4">
          <Link to="/" className="text-white text-2xl font-bold shrink-0">
            Shop<span className="text-amazon-yellow">Zone</span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="flex w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-amazon-yellow"
              />
              <button className="bg-amazon-yellow hover:bg-amazon-orange px-4 rounded-r-lg">
                <Search className="w-5 h-5 text-amazon" />
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 ml-auto">
            <button onClick={() => dispatch(toggleDarkMode())} className="text-white hover:text-amazon-yellow">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {isAuthenticated ? (
              <>
                <span className="text-gray-300 text-sm">Hi, {user?.name || 'User'}</span>
                <button onClick={() => dispatch(logout())} className="text-white hover:text-amazon-yellow">
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <Link to="/login" className="text-white hover:text-amazon-yellow flex items-center gap-1">
                <User className="w-5 h-5" /> Sign In
              </Link>
            )}
            <Link to="/cart" className="text-white hover:text-amazon-yellow relative">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amazon-yellow text-amazon text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden text-white ml-auto">
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <div className="flex">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="flex-1 px-3 py-2 rounded-l-lg text-gray-900 text-sm focus:outline-none"
            />
            <button className="bg-amazon-yellow px-3 rounded-r-lg">
              <Search className="w-4 h-4 text-amazon" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenu && (
        <div className="md:hidden bg-amazon-light px-4 pb-4 space-y-3">
          <button onClick={() => dispatch(toggleDarkMode())} className="text-white flex items-center gap-2 w-full">
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />} {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          {isAuthenticated ? (
            <>
              <span className="text-gray-300 text-sm block">Hi, {user?.name || 'User'}</span>
              <button onClick={() => { dispatch(logout()); setMobileMenu(false); }} className="text-white flex items-center gap-2">
                <LogOut className="w-5 h-5" /> Sign Out
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMobileMenu(false)} className="text-white flex items-center gap-2">
              <User className="w-5 h-5" /> Sign In
            </Link>
          )}
          <Link to="/cart" onClick={() => setMobileMenu(false)} className="text-white flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" /> Cart ({cartCount})
          </Link>
        </div>
      )}
    </nav>
  );
}
