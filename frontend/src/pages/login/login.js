import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import { FcGoogle } from 'react-icons/fc'; // Google icon
import { FaFacebook, FaTwitter } from 'react-icons/fa'; // Facebook and Twitter icons

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Logic for login (can be added later)
        console.log('Email:', email);
        console.log('Password:', password);
    };

    const handleGoogleLogin = () => {
        console.log('Login with Google');
        // Add logic for Google login
    };

    const handleFacebookLogin = () => {
        console.log('Login with Facebook');
        // Add logic for Facebook login
    };

    const handleTwitterLogin = () => {
        console.log('Login with Twitter');
        // Add logic for Twitter login
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-200">
            <form className="bg-white p-10 rounded-2xl shadow-2xl w-[480px]">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-700">Login</h2>
                <div className="mb-4 relative">
                    <label className="block text-sm font-medium text-gray-600">Username</label>
                    <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="Type your username"
                    />
                    <span className="absolute left-3 top-9 text-gray-400">
                        <i className="fas fa-user"></i>
                    </span>
                </div>
                <div className="mb-4 relative">
                    <label className="block text-sm font-medium text-gray-600">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="Type your password"
                    />
                    <span className="absolute left-3 top-9 text-gray-400">
                        <i className="fas fa-lock"></i>
                    </span>
                </div>
                <div className="flex justify-between items-center mb-6">
                    <span></span>
                    <Link to="/forgot-password" className="text-sm text-purple-500 hover:text-purple-600">
                        Forgot password?
                    </Link>
                </div>
                <button
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white py-2 rounded-lg hover:opacity-90 transition duration-300"
                >
                    LOGIN
                </button>
                <p className="mt-6 text-center text-gray-600">Or Sign Up Using</p>
                <div className="flex justify-center gap-4 mt-4">
                    <button
                        onClick={handleFacebookLogin}
                        className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition duration-300"
                    >
                        <FaFacebook size={20} />
                    </button>
                    <button
                        onClick={handleTwitterLogin}
                        className="p-3 rounded-full bg-blue-400 text-white hover:bg-blue-500 transition duration-300"
                    >
                        <FaTwitter size={20} />
                    </button>
                    <button
                        onClick={handleGoogleLogin}
                        className="p-3 rounded-full bg-white border border-gray-300 hover:bg-gray-100 transition duration-300"
                    >
                        <FcGoogle size={20} />
                    </button>
                </div>
                <p className="mt-6 text-center text-gray-600">Or Sign Up Using</p>
                <p className="mt-2 text-center">
                    <Link to="/signup" className="text-purple-500 hover:text-purple-600">SIGN UP</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;









