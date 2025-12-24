import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.classList.contains('dark'));
  const navigate = useNavigate();

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await authService.login({ email, password });
      if (response.detail.message === 'success') {
        navigate('/dashboard');
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display min-h-screen flex flex-col overflow-x-hidden transition-colors duration-300">
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-[#282e39] px-6 py-4 md:px-10">
        <div className="flex items-center gap-3 text-slate-900 dark:text-white cursor-pointer" onClick={() => navigate('/')}>
          <div className="size-8 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">security</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Site 360</h2>
        </div>
        <div className="flex items-center gap-4" style={{ paddingRight: '24px' }}>
          <span className="hidden md:block text-sm font-medium text-slate-500 dark:text-[#9da6b9]">New to Site 360?</span>
          {/* <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-slate-200 dark:bg-[#282e39] hover:bg-slate-300 dark:hover:bg-[#3b4354] text-slate-900 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
            <span className="truncate">Sign Up</span>
          </button> */}
          <button 
            className="flex items-center justify-center size-9 rounded-lg bg-slate-200 dark:bg-[#282e39] hover:bg-slate-300 dark:hover:bg-[#3b4354] text-slate-900 dark:text-white transition-colors" 
            onClick={toggleDarkMode}
          >
            <span className={`material-symbols-outlined text-[20px] ${isDarkMode ? 'hidden' : 'block'}`}>dark_mode</span>
            <span className={`material-symbols-outlined text-[20px] ${isDarkMode ? 'block' : 'hidden'}`}>light_mode</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-[540px] space-y-8 bg-white dark:bg-[#111318] p-10  rounded-2xl border border-slate-200 dark:border-[#282e39] shadow-2xl">
          
          <div className="flex flex-col gap-2" style={{ padding: '20px' }}>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white ">
              Log in
            </h1>
            <p className="text-slate-500 dark:text-[#9da6b9] text-base font-medium">
              Welcome back! Please enter your details.
            </p>
          </div>

          <form className="flex flex-col gap-6 mt-8" onSubmit={handleLogin} style={{ padding: '20px' }}>
            <div className="flex flex-col gap-2.5 p-3">
              <label className="text-slate-900 dark:text-white text-sm font-semibold" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <input 
                  className="flex w-full rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/40 focus:border-primary border border-slate-300 dark:border-[#3b4354] bg-slate-50 dark:bg-[#1c1f27] h-12 placeholder:text-slate-400 dark:placeholder:text-[#64748b] pl-11 pr-4 text-base transition-all" 
                  id="email" 
                  placeholder="name@company.com" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  required style={{ padding: '24px' }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 p-3">
              <label className="text-slate-900 dark:text-white text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 z-10">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input 
                  className="flex w-full rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/40 focus:border-primary border border-slate-300 dark:border-[#3b4354] bg-slate-50 dark:bg-[#1c1f27] h-12 placeholder:text-slate-400 dark:placeholder:text-[#64748b] pl-11 pr-12 text-base transition-all" 
                  id="password" 
                  placeholder="••••••••" 
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  required style={{ padding: '24px' }}
                />
                <button 
                  className="absolute inset-y-0 right-0 flex items-center justify-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility' : 'visibility_off'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 mb-2">
              <div className="flex items-center gap-2">
                <input className="size-4 rounded border-slate-300 dark:border-[#3b4354] bg-slate-50 dark:bg-[#1c1f27] text-primary focus:ring-primary/50" id="remember" type="checkbox"/>
                <label className="text-sm font-medium text-slate-600 dark:text-[#9da6b9] cursor-pointer" htmlFor="remember">Remember me</label>
              </div>
              <a className="text-sm font-bold text-primary hover:underline transition-all" href="#">
                Forgot Password?
              </a>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg text-center animate-shake">
                {error}
              </div>
            )}

            <button 
              className="flex w-full cursor-pointer items-center justify-center rounded-xl h-12 bg-primary hover:bg-blue-600 text-white text-base font-bold transition-all shadow-lg shadow-primary/25 mt-2 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </span>
              ) : 'Log In'}
            </button>

            
          </form>
        </div>

        {/* Footer Links */}
        <div className="mt-12 flex gap-8 text-sm font-medium text-slate-500 dark:text-[#64748b]">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-primary transition-colors" href="#">Help Center</a>
        </div>
      </main>
    </div>
  );
};

export default Login;
