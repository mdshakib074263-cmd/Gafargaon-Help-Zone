import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login = ({ onLogin, isAdmin }: { onLogin: () => void; isAdmin: boolean }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAdmin) {
      navigate('/admin');
    }
  }, [isAdmin, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      onLogin();
    } else {
      setError('ভুল পাসওয়ার্ড');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl">
        <h2 className="text-2xl font-black text-slate-800 text-center mb-8">এডমিন লগইন</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
            placeholder="পাসওয়ার্ড দিন"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100">লগইন করুন</button>
        </form>
      </div>
    </div>
  );
};
