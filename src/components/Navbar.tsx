import { Sparkles, Shirt, Library, User, Images, Layers, LayoutDashboard } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
  user: UserProfile | null;
  onLogout: () => void;
  isEngineLive: boolean;
}

export default function Navbar({ currentView, setView, user, onLogout, isEngineLive }: NavbarProps) {
  const navItems = [
    { id: 'landing', label: 'Home', icon: Shirt, authRequired: false },
    { id: 'catalog', label: 'Wardrobe', icon: Library, authRequired: false },
    { id: 'studio', label: 'AI Try-On Studio', icon: Sparkles, authRequired: true },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, authRequired: true },
    { id: 'photos', label: 'My Posing Library', icon: Images, authRequired: true },
    { id: 'saved', label: 'Saved Looks', icon: Layers, authRequired: true },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E1DA] bg-white/80 backdrop-blur-md text-[#1A1A1A]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo - Serifs and Luxury spacing */}
        <div 
          onClick={() => setView('landing')} 
          className="flex cursor-pointer items-center space-x-3.5 transition-opacity hover:opacity-95"
          id="nav-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-md">
            <span className="font-serif italic text-base font-bold">f</span>
          </div>
          <div>
            <span className="font-serif text-2xl font-black italic tracking-tighter uppercase text-[#1A1A1A]">
              FitMirror <span className="text-xs font-sans tracking-wide uppercase font-normal text-[#9D9689] bg-[#F2F0EC] px-1.5 py-0.5 rounded ml-1">Lite</span>
            </span>
            <span className="block text-[9px] tracking-[0.25em] text-[#9D9689] uppercase font-serif mt-0.5">
              AI-Powered Couture
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1" id="nav-desktop-links">
          {navItems.map((item) => {
            // Skip if auth required and no user is logged in
            if (item.authRequired && !user) return null;
            // Skip landing if logged in
            if (item.id === 'landing' && user) return null;

            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-black text-white border border-black shadow-sm'
                    : 'text-[#9D9689] hover:text-black hover:bg-[#F2F0EC]/80'
                }`}
                id={`nav-link-${item.id}`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#9D9689]'}`} />
                <span className="font-serif">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Connection Mode Status and User Profile Widget */}
        <div className="flex items-center space-x-4" id="nav-actions">
          {/* Engine Connection Banner */}
          <div className="hidden lg:flex items-center space-x-2 rounded-full border border-[#E5E1DA] bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#9D9689] shadow-sm" id="engine-status-badge">
            <span className={`relative flex h-2 w-2`}>
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isEngineLive ? 'bg-black' : 'bg-amber-500'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isEngineLive ? 'bg-black' : 'bg-amber-500'}`}></span>
            </span>
            <span className="font-serif font-semibold">
              {isEngineLive ? 'Replicate Engine Active' : 'Sandbox Emulator'}
            </span>
          </div>

          {user ? (
            <div className="flex items-center space-x-3 border-l border-[#E5E1DA] pl-4">
              <div className="hidden sm:block text-right">
                <span className="block text-xs font-bold text-[#1A1A1A]">{user.name}</span>
                <span className="block text-[9px] font-serif uppercase tracking-widest text-[#9D9689]">Premium Member</span>
              </div>
              
              {/* Profile Avatar Triggering Dashboard */}
              <button 
                onClick={() => setView('dashboard')}
                className="group relative h-9 w-9 overflow-hidden rounded-full border border-black hover:ring-2 hover:ring-black transition-all shadow-sm focus:outline-none animate-fade-in"
                id="user-avatar-btn"
              >
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform group-hover:scale-110" 
                />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setView('login')}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9D9689] hover:text-black transition-all cursor-pointer"
                id="btn-nav-login"
              >
                Login
              </button>
              <button
                onClick={() => setView('register')}
                className="px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full bg-black text-white hover:bg-neutral-800 transition-all shadow-md cursor-pointer"
                id="btn-nav-register"
              >
                Join Couture
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Mobile view sub-ribbon */}
      <div className="md:hidden flex items-center justify-around border-t border-[#E5E1DA] bg-white px-2 py-2 text-xs font-medium overflow-x-auto gap-1">
        {navItems.map((item) => {
          if (item.authRequired && !user) return null;
          if (item.id === 'landing' && user) return null;

          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full whitespace-nowrap text-[10px] uppercase font-bold tracking-wider ${
                isActive ? 'bg-black text-white font-bold' : 'text-[#9D9689] hover:text-[#1A1A1A]'
              }`}
            >
              <item.icon className="h-3.5 w-3.5" />
              <span className="font-serif">{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
