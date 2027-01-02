
import { Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import api from '../../api/axios.js';

export default function AdminNavbar() {
    const navigate = useNavigate();

    const [cartCount, setCartCount] = useState(0);
    const token = localStorage.getItem('token');

    useEffect(() => {
        const loadCart = async () => {
            if (!token) {
                setCartCount(0);
                return;
            }

            try {
                const response = await api.get("/cart");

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
        
    }, [token]);

    const logout = () => {
        localStorage.clear();
        setCartCount(0);
        navigate('/admin/login');
    };

    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-gray-900 text-white">

            <Link to="/admin/dashboard" className="text-xl font-bold">
                E-com Store
            </Link>

            <div className="flex items-center gap-6">

                <Link to="/admin/products" className="hover:text-gray-300">Products</Link>
                <Link to="/admin/orders" className="hover:text-gray-300">Orders</Link>

                {!token ? (
                    <>
                        <Link to="/admin/login" className="cursor-pointer">
                            Login
                        </Link>
                    </>
                ) : (
                    <>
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
