import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { UtensilsCrossed, ShoppingCart, LogOut, MapPin } from 'lucide-react';
import { useEffect } from 'react';

export default function Navigation() {
  const { user, signOut } = useAuth();
  const { cartCount, refreshCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      refreshCart();
    }
  }, [user, refreshCart]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/menu" className="flex items-center space-x-2 group">
            <div className="bg-orange-500 p-2 rounded-lg group-hover:bg-orange-600 transition">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">FoodHub</span>
          </Link>

          <div className="flex items-center space-x-4">
            {user && (
              <>
                <Link
                  to="/addresses"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  <MapPin className="w-5 h-5 text-gray-700" />
                  <span className="text-gray-700 font-medium">Addresses</span>
                </Link>
                <Link
                  to="/cart"
                  className="relative flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-700" />
                  <span className="text-gray-700 font-medium">Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition text-gray-700"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
