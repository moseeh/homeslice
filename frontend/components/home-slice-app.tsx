'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { Toast } from '@/components/ui/toast';
import { LandingPage } from '@/components/pages/landing-page';
import { MarketplacePage } from '@/components/pages/marketplace-page';
import { LoginPage, SignupPage } from '@/components/pages/auth-pages';
import { DashboardPage } from '@/components/pages/dashboard-page';
import { PropertyDetailPage } from '@/components/pages/property-detail-page';
import { TransactionsPage } from '@/components/pages/transactions-page';
import { AdminPanel } from '@/components/ui/admin-panel';
import { User, Property, Toast as ToastType } from '@/lib/types';

const HomeSliceApp: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<ToastType[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [stellarConnected, setStellarConnected] = useState(false);
  const [walletBalance, setWalletBalance] = useState<Record<string, number>>({});
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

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
    setStellarConnected(false);
    setWalletBalance({});
    setCurrentPage('landing');
    showToast('Logged out successfully', 'success');
  };

  // Keyboard shortcut for admin panel (Ctrl+Shift+A)
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'A') {
        event.preventDefault();
        setShowAdminPanel(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
        return (
          <DashboardPage
            user={user}
            setCurrentPage={setCurrentPage}
            showToast={showToast}
            stellarConnected={stellarConnected}
            setStellarConnected={setStellarConnected}
            walletBalance={walletBalance}
            setWalletBalance={setWalletBalance}
            showWalletModal={showWalletModal}
            setShowWalletModal={setShowWalletModal}
          />
        );
      case 'property-detail':
        return (
          <PropertyDetailPage
            selectedProperty={selectedProperty}
            setCurrentPage={setCurrentPage}
            user={user}
            stellarConnected={stellarConnected}
            showToast={showToast}
            walletBalance={walletBalance}
            setWalletBalance={setWalletBalance}
            setShowWalletModal={setShowWalletModal}
          />
        );
      case 'transactions':
        return <TransactionsPage />;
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
        stellarConnected={stellarConnected}
        setShowWalletModal={setShowWalletModal}
      />
      <main>
        {renderCurrentPage()}
      </main>
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* Admin Panel - Access with Ctrl+Shift+A */}
      <AdminPanel
        isOpen={showAdminPanel}
        onClose={() => setShowAdminPanel(false)}
        showToast={showToast}
      />
    </div>
  );
};

export default HomeSliceApp;
