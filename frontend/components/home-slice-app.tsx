'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { Toast } from '@/components/ui/toast';
import { LandingPage } from '@/components/pages/landing-page';
import { MarketplacePage } from '@/components/pages/marketplace-page';
import { LoginPage, SignupPage } from '@/components/pages/auth-pages';
import { User, Property, Toast as ToastType } from '@/lib/types';

const HomeSliceApp: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<ToastType[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const showToast = (message: string, type: ToastType['type'] = 'info') => {
    const id = Date.now();
    const toast: ToastType = { id, message, type };
    setToasts(prev => [...prev, toast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const logout = () => {
    setUser(null);
    setCurrentPage('landing');
    showToast('Logged out successfully', 'success');
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage setCurrentPage={setCurrentPage} />;
      case 'login':
        return (
          <LoginPage 
            setUser={setUser} 
            setCurrentPage={setCurrentPage} 
            showToast={showToast} 
          />
        );
      case 'signup':
        return (
          <SignupPage 
            setUser={setUser} 
            setCurrentPage={setCurrentPage} 
            showToast={showToast} 
          />
        );
      case 'marketplace':
        return (
          <MarketplacePage 
            setSelectedProperty={setSelectedProperty}
            setCurrentPage={setCurrentPage}
          />
        );
      case 'dashboard':
        // TODO: Implement dashboard page
        return (
          <div className="bg-black min-h-screen pt-20 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-white mb-4">Dashboard</h1>
              <p className="text-gray-400">Dashboard coming soon...</p>
            </div>
          </div>
        );
      case 'property-detail':
        // TODO: Implement property detail page
        return (
          <div className="bg-black min-h-screen pt-20 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-white mb-4">
                {selectedProperty ? selectedProperty.title : 'Property Details'}
              </h1>
              <p className="text-gray-400">Property details coming soon...</p>
              <button
                onClick={() => setCurrentPage('marketplace')}
                className="mt-4 text-yellow-500 hover:text-yellow-400"
              >
                ← Back to Marketplace
              </button>
            </div>
          </div>
        );
      default:
        return <LandingPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-black min-h-screen">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        logout={logout}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      <main>
        {renderCurrentPage()}
      </main>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default HomeSliceApp;
