import { useEffect } from "react";
import Navbar from "../components/customer/Navbar.jsx";
import { Outlet } from "react-router";

export default function CustomerLayout() {

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
}