import React from 'react';
import { X } from 'lucide-react';
import { Toast as ToastType } from '@/lib/types';

interface ToastProps {
  toasts: ToastType[];
  removeToast: (id: number) => void;
}

const Toast: React.FC<ToastProps> = ({ toasts, removeToast }) => {

  const getToastStyles = (type: ToastType['type']) => {
    switch (type) {
      case 'success':
        return 'border-green-500/20 bg-green-500/10';
      case 'error':
        return 'border-red-500/20 bg-red-500/10';
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/10';
      default:
        return 'border-blue-500/20 bg-blue-500/10';
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            bg-gray-900 border border-gray-700 rounded-lg p-4 shadow-xl max-w-md animate-slide-in
            ${getToastStyles(toast.type)}
          `}
        >
          <div className="flex items-center space-x-3">
            {toast.type === 'success' && <div className="w-2 h-2 bg-green-400 rounded-full"></div>}
            {toast.type === 'error' && <div className="w-2 h-2 bg-red-400 rounded-full"></div>}
            {toast.type === 'warning' && <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>}
            {toast.type === 'info' && <div className="w-2 h-2 bg-blue-400 rounded-full"></div>}
            <span className="flex-1 text-sm font-medium text-white">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export { Toast };
