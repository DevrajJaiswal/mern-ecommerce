import { useEffect } from "react";
import AdminNavbar from '../components/admin/AdminNavbar.jsx';
import { Outlet } from "react-router";

export default function AdminLayout() {

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/admin/login';
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <AdminNavbar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
}