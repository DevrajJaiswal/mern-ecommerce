import { useState } from 'react';
import api from '../api/axios.js';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [successMessage, setSuccessMessage] = useState(null);

  const [error, setError] = useState(null);

  const isValidUserInput = (name, email, password) => {
    if (!name || !email || !password) {
      return { isValid: false, message: "Please provide all required fields" };
    }

    if (name.length < 3) {
      return { isValid: false, message: "Name must be at least 3 characters long" };
    }

    if (!validateEmail(email)) {
      return { isValid: false, message: "Please enter a valid email address" };
    }

    if (password.length < 6) {
      return { isValid: false, message: "Password must be at least 6 characters long" };
    }

    return { isValid: true, message: null };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, message } = isValidUserInput(formData.name, formData.email, formData.password);

    if (!isValid) {
      setError(message);
      return;
    }

    setError(null);

    try {
      const response = await api.post('/auth/signup', formData);

      if (response.status === 201) {
        setFormData({
          name: '',
          email: '',
          password: ''
        });
        setSuccessMessage('Account created successfully!');
      }
    } catch (err) {
      if (err.response?.status === 409) {
        setError('User already exists.');
        return;
      }

      setError(err.response?.data?.message || 'Something went wrong');
      console.error('Error submitting form:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-100">

        {/* Success Message */}
        <div className="mb-6 text-center">
          {successMessage && (
            <p className="text-green-500 text-sm mt-2">
              {successMessage}
            </p>
          )}
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Create an Account
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Sign up to get started
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password *
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm mt-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
          >
            Create Account
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-semibold hover:text-blue-700">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}