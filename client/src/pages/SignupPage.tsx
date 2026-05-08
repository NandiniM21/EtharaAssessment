import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

const SignupPage: React.FC = () => {
  const { signup, isAuthenticated, isLoading: authLoading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState<'ADMIN' | 'MEMBER'>('MEMBER');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (authLoading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup({ name, email, password, role });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans text-black">
      {/* Left Column - Form */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center px-8 sm:px-16 lg:px-24">
        <div className="max-w-[400px] w-full mx-auto">
          <h1 className="text-4xl font-bold mb-4 tracking-tight text-black">Create your account</h1>
          <p className="text-[#6B7280] text-sm mb-10 leading-relaxed max-w-[320px]">
            Join the workspace and organize your tasks with Tuga's App. Get started for free.
          </p>

          <form onSubmit={submit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg text-center">
                {error}
              </div>
            )}

            <div>
              <input
                id="signup-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-6 py-4 bg-transparent border border-gray-300 rounded-full text-sm text-black placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                required
              />
            </div>

            <div>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full px-6 py-4 bg-transparent border border-gray-300 rounded-full text-sm text-black placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                required
              />
            </div>

            <div className="relative">
              <input
                id="signup-password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (Min. 6 characters)"
                className="w-full px-6 py-4 bg-transparent border border-gray-300 rounded-full text-sm text-black placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors pr-12"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="pt-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 px-2">Select Role</label>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setRole('MEMBER')}
                  className={`flex-1 py-3 px-4 rounded-full text-sm font-medium border transition-colors ${
                    role === 'MEMBER'
                      ? 'border-black bg-black text-white'
                      : 'border-gray-300 bg-transparent text-gray-600 hover:border-gray-400'
                  }`}
                >
                  Member
                </button>
                <button
                  type="button"
                  onClick={() => setRole('ADMIN')}
                  className={`flex-1 py-3 px-4 rounded-full text-sm font-medium border transition-colors ${
                    role === 'ADMIN'
                      ? 'border-black bg-black text-white'
                      : 'border-gray-300 bg-transparent text-gray-600 hover:border-gray-400'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            <button
              id="signup-submit"
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-4 bg-black text-white rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors disabled:opacity-70 flex justify-center items-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Register'
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-center space-x-4">
            <div className="h-px bg-gray-200 flex-1"></div>
            <span className="text-xs text-gray-400 uppercase tracking-wide">or register with</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <div className="flex justify-center space-x-4 mt-6">
            <button className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors group">
              <span className="font-bold text-lg group-hover:scale-110 transition-transform">G</span>
            </button>
            <button className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors group">
              <span className="font-bold text-lg group-hover:scale-110 transition-transform text-2xl mb-1"></span>
            </button>
            <button className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors group">
              <span className="font-bold text-lg group-hover:scale-110 transition-transform">f</span>
            </button>
          </div>

          <div className="mt-10 text-center text-sm text-[#6B7280]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#32D390] font-semibold hover:underline">
              Log in now
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column - Illustration */}
      <div className="hidden lg:flex lg:w-[55%] bg-[#F4F9F4] p-8 items-center justify-center flex-col relative m-4 rounded-[40px]">
        <div className="w-full max-w-lg relative flex-1 flex flex-col items-center justify-center">
          <img src="/illustration.png" alt="Meditation Illustration" className="w-[80%] object-contain" />
        </div>
        
        <div className="text-center mt-auto pb-10">
          <p className="text-xl font-bold text-black mb-1">
            Make your work easier and organized
          </p>
          <p className="text-xl font-bold text-black">
            with <span className="text-black">Tuga's App</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
