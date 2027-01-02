import {useState, useEffect} from 'react';
import { useNavigate } from 'react-router';
import api from '../../api/axios.js';

export default function Dashboard() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    // const [stats, setStats] = useState({
    //     totalUsers: 0,
    //     totalOrders: 0,
    //     totalRevenue: 0
    // });

    useEffect(() => {
        if (!token) {
            navigate("/admin/login");
            return;
        }
        // const fetchStats = async () => {
        //     try {
        //         const response = await api.get('/admin/dashboard/stats');
        //         if (response.status === 200) {
        //             setStats(response.data);
        //         }
        //     } catch (error) {
        //         console.error('Error fetching dashboard stats:', error);
        //     }
        // };

        // fetchStats();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Total Users</h2>
                    <p className="text-3xl font-bold text-blue-500">{stats.totalUsers}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Total Orders</h2>
                    <p className="text-3xl font-bold text-green-500">{stats.totalOrders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold text-gray-700">Total Revenue</h2>
                    <p className="text-3xl font-bold text-purple-500">${stats.totalRevenue.toFixed(2)}</p>
                </div>
            </div> */}
        </div>
    );
}