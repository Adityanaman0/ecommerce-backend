import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore, useCartStore } from '../store/useStore';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user, logout } = useAuthStore();
  const { getItemCount } = useCartStore();
  const cartCount = getItemCount();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${searchQuery}`;
    }
  };

  return (
    <header className="bg-white border-b-2 border-black sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-tight">
            STORE
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border-2 border-black rounded-none focus:outline-none"
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 bg-black text-white hover:bg-gray-800">
                <Search size={20} />
              </button>
            </div>
          </form>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="font-medium hover:text-gray-600 transition-colors">
              Products
            </Link>
            {isAuthenticated && user?.role === 'admin' && (
              <Link to="/admin" className="font-medium hover:text-gray-600 transition-colors">
                Admin
              </Link>
            )}
            <Link to="/cart" className="relative hover:text-gray-600 transition-colors">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 hover:text-gray-600 transition-colors">
                  <User size={24} />
                  <span className="font-medium">{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-black opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">
                    Profile
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">
                    Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-primary">
                Login
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t-2 border-black">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-black rounded-none focus:outline-none"
                />
                <button type="submit" className="absolute right-0 top-0 h-full px-4 bg-black text-white">
                  <Search size={20} />
                </button>
              </div>
            </form>
            <nav className="flex flex-col space-y-4">
              <Link to="/products" className="font-medium hover:text-gray-600">
                Products
              </Link>
              <Link to="/cart" className="font-medium hover:text-gray-600 flex items-center">
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="font-medium hover:text-gray-600">
                    Profile
                  </Link>
                  <Link to="/orders" className="font-medium hover:text-gray-600">
                    Orders
                  </Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="font-medium hover:text-gray-600">
                      Admin
                    </Link>
                  )}
                  <button onClick={logout} className="font-medium hover:text-gray-600 text-left">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn-primary inline-block text-center">
                  Login
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
