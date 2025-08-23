'use client';

import React, { useState, useEffect } from 'react';
import { X, Users, Trash2, Database } from 'lucide-react';
import { Button } from './button';
import { GlassCard } from './glass-card';
import { enhancedStellarIntegration } from '@/lib/enhanced-stellar-integration';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  showToast
}) => {
  const [users, setUsers] = useState<any[]>([]);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    if (isOpen) {
      loadUsers();
    }
  }, [isOpen]);

  const loadUsers = async () => {
    try {
      const allUsers = enhancedStellarIntegration.getAllUsers();
      const count = await enhancedStellarIntegration.getUserCount();
      setUsers(allUsers);
      setUserCount(count);
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  };

  const clearAllUsers = () => {
    if (confirm('Are you sure you want to clear all users? This cannot be undone.')) {
      enhancedStellarIntegration.clearAllUsers();
      setUsers([]);
      setUserCount(0);
      showToast('All users cleared successfully', 'success');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <GlassCard className="w-full max-w-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Database className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Admin Panel</h2>
          <p className="text-gray-400">Manage user data and system settings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-2xl font-bold text-white">{userCount}</p>
                <p className="text-sm text-gray-400">Registered Users</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Database className="w-8 h-8 text-green-400" />
              <div>
                <p className="text-2xl font-bold text-white">Local</p>
                <p className="text-sm text-gray-400">Storage Type</p>
              </div>
            </div>
          </div>
        </div>

        {/* User List */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Registered Users</h3>
          {users.length > 0 ? (
            <div className="space-y-3">
              {users.map((user, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-white font-medium">{user.fullName}</p>
                      <p className="text-sm text-gray-400">{user.email}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Wallet: {user.stellarAddress.slice(0, 8)}...{user.stellarAddress.slice(-8)}
                      </p>
                      <p className="text-xs text-gray-500">
                        Registered: {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        user.isActive 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">No users registered yet</p>
              <p className="text-sm text-gray-500">Users will appear here after registration</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-300 font-medium">Danger Zone</p>
                <p className="text-sm text-red-200">Clear all user data from local storage</p>
              </div>
              <Button
                variant="ghost"
                onClick={clearAllUsers}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Users
              </Button>
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Database className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-sm text-blue-300 font-medium">Storage Information</p>
                <p className="text-xs text-blue-200">
                  User data is stored locally in your browser's localStorage. 
                  This data persists between sessions but is specific to this browser.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="flex justify-between items-center">
            <p className="text-xs text-gray-500">
              Admin Panel - Development Mode
            </p>
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export { AdminPanel };
