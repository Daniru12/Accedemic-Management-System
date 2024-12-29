import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import { FcGoogle } from 'react-icons/fc'; // Google icon
import { FaFacebook, FaTwitter } from 'react-icons/fa'; // Facebook and Twitter icons

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = (e) => {
        e.preventDefault();
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Password:', password);
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-200">
            <form className="bg-white p-10 rounded-2xl shadow-2xl w-[480px]">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-700">Signup</h2>
                <div className="mb-4 relative">
                    <label className="block text-sm font-medium text-gray-600">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="Enter your name"
                    />
                    <span className="absolute left-3 top-9 text-gray-400">
                        <i className="fas fa-user"></i>
                    </span>
                </div>
                <div className="mb-4 relative">
                    <label className="block text-sm font-medium text-gray-600">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="Enter your email"
                    />
                    <span className="absolute left-3 top-9 text-gray-400">
                        <i className="fas fa-envelope"></i>
                    </span>
                </div>
                <div className="mb-4 relative">
                    <label className="block text-sm font-medium text-gray-600">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="Enter your password"
                    />
                    <span className="absolute left-3 top-9 text-gray-400">
                        <i className="fas fa-lock"></i>
                    </span>
                </div>
                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white py-2 rounded-lg hover:opacity-90 transition duration-300"
                >
                    SIGNUP
                </button>
                <p className="mt-6 text-center text-gray-600">Or Sign Up Using</p>
                <div className="flex justify-center gap-4 mt-4">
                    <button
                        className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition duration-300"
                    >
                        <FaFacebook size={20} />
                    </button>
                    <button
                        className="p-3 rounded-full bg-blue-400 text-white hover:bg-blue-500 transition duration-300"
                    >
                        <FaTwitter size={20} />
                    </button>
                    <button
                        className="p-3 rounded-full bg-white border border-gray-300 hover:bg-gray-100 transition duration-300"
                    >
                        <FcGoogle size={20} />
                    </button>
                </div>
                <p className="mt-6 text-center text-gray-600">Already have an account?</p>
                <p className="mt-2 text-center">
                    <Link to="/login" className="text-purple-500 hover:text-purple-600">LOGIN</Link>
                </p>
            </form>
        </div>
    );
};

export default Signup;


