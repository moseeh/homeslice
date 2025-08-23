import React from 'react';
import { Home, Menu, X, LogOut, Wallet, Search, BarChart3, Activity, Bell, Shield, Zap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { User as UserType } from '@/lib/types';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  user: UserType | null;
  logout: () => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  stellarConnected: boolean;
  setShowWalletModal: (show: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({
  currentPage,
  setCurrentPage,
  user,
  logout,
  isMenuOpen,
  setIsMenuOpen,
  stellarConnected,
  setShowWalletModal
}) => {
  const navItems = [
    ...(user ? [
      { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
      { id: 'marketplace', label: 'Marketplace', icon: Search }
    ] : [])
  ];

  const scrollToSection = (sectionId: string) => {
    // First navigate to landing page if not already there
    if (currentPage !== 'landing') {
      setCurrentPage('landing');
      // Wait for page to load then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/10 mb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo on extreme left */}
          <div
            className="hidden md:flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentPage('landing')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-black" />
            </div>
            <span className="text-lg font-bold text-white">HomeSlice</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-gray-800 text-yellow-500'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Desktop Auth Buttons and Logo */}
          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <Bell className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white" />
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage('login')}
                  className="border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black text-sm px-4"
                >
                  Sign In
                </Button>
                <Button size="sm" onClick={() => setCurrentPage('signup')} className="text-sm px-4">
                  Get Started
                </Button>
              </div>
            )}
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="md:hidden flex items-center justify-between w-full">
            {/* Logo for mobile/tablet */}
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => setCurrentPage('landing')}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-black" />
              </div>
              <span className="text-lg font-bold text-white">HomeSlice</span>
            </div>

            {/* Hamburger menu on the right */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10 py-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'text-yellow-500 bg-yellow-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-4 h-4 inline mr-2" />
                  {item.label}
                </button>
              ))}
              
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5"
                >
                  <LogOut className="w-4 h-4 inline mr-2" />
                  Logout
                </button>
              ) : (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => {
                      setCurrentPage('login');
                      setIsMenuOpen(false);
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    className="w-full justify-start"
                    onClick={() => {
                      setCurrentPage('signup');
                      setIsMenuOpen(false);
                    }}
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export { Navigation };
