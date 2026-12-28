
import { Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import api from '../api/axios.js';

export default function Navbar() {
    const navigate = useNavigate();

    const [cartCount, setCartCount] = useState(0);
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const loadCart = async () => {
            if (!userId) {
                setCartCount(0);
                return;
            }

            try {
                const response = await api.get(`/cart/${userId}`);

                const total = response.data.cart.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                );

                setCartCount(total);

            } catch (error) {
                console.error('Cart load failed:', error);
            }
        };

        loadCart();
    
        window.addEventListener('cartUpdated', loadCart);

        return () => {
            window.removeEventListener('cartUpdated', loadCart);
        };
        
    }, [userId]);

    const logout = () => {
        localStorage.clear();
        setCartCount(0);
        navigate('/login');
    };

    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-gray-900 text-white">

            <Link to="/" className="text-xl font-bold">
                E-com Store
            </Link>

            <div className="flex items-center gap-6">

                <Link to="/cart" className="relative">
                    🛒 Cart

                    {cartCount > 0 && (
                        <span className="ml-1 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
                            {cartCount}
                        </span>
                    )}
                </Link>

                {!userId ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                ) : (
                    <>
                        <Link to="/orders">My Orders</Link>
                        <button
                            onClick={logout}
                            className="bg-red-500 px-4 py-2 rounded cursor-pointer"
                        >
                            Logout
                        </button>
                    </>
                )}

            </div>
        </nav>
    );
}
