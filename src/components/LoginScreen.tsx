import React, { useState } from 'react';
import { AlertCircle, Lock } from 'lucide-react';
import axios from 'axios';

export interface LoginScreenProps {
  onLogin: (u: string, p: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTesting(true);
    setError(null);
    try {
      await axios.post('/api/login', { rememberMe }, {
        auth: { username, password }
      });
      onLogin(username, password);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[200] flex items-center justify-center p-4">
      <div className="bg-[var(--panel-bg)] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border border-tardis/30">
        <div className="flex justify-center items-center p-6 border-b border-tardis/20 bg-gradient-to-r from-tardis to-tardis-dark text-white">
          <h2 className="text-2xl font-bold flex items-center tracking-tight">
            <Lock className="w-6 h-6 mr-3 text-dalek" />
            Sign In
          </h2>
        </div>
        
        <form onSubmit={handleLogin} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-tardis">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-tardis transition-shadow"
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-tardis">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:ring-2 focus:ring-tardis transition-shadow"
              required
            />
          </div>
          
          <div className="flex items-center pt-2">
            <input
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 text-tardis bg-[var(--bg-color)] border-[var(--border-color)] rounded focus:ring-tardis focus:ring-2"
            />
            <label htmlFor="rememberMe" className="ml-2 text-sm font-medium text-[var(--text-color)]">
              Remember me (90 days)
            </label>
          </div>
          
          <div className="pt-2">
            <button 
              type="submit"
              disabled={isTesting || !username || !password}
              className="w-full py-3 bg-tardis text-white font-bold rounded-lg hover:bg-tardis-light transition-colors shadow-md disabled:opacity-50 flex items-center justify-center"
            >
              {isTesting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Authenticating...
                </>
              ) : 'Sign In'}
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-100 text-red-800 border border-red-300 rounded-lg text-sm flex items-start">
              <AlertCircle className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
