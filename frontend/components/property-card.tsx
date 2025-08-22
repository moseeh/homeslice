import React from 'react';
import { Home, TrendingUp, MapPin } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Property } from '@/lib/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onViewDetails }) => {
  const progressPercentage = ((property.totalShares - property.availableShares) / property.totalShares) * 100;

  return (
    <GlassCard className="overflow-hidden hover:scale-105 transition-transform duration-300">
      <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
        <Home className="w-12 h-12 text-gray-400" />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-white">{property.title}</h3>
          <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs">
            {property.propertyType}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-4 flex items-center">
          <MapPin className="w-4 h-4 mr-1" />
          {property.location}
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-400">Total Value</p>
            <p className="text-white font-semibold">{formatCurrency(property.totalValue)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Expected Return</p>
            <p className="text-green-400 font-semibold flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              {formatPercentage(property.expectedReturn)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Min Investment</p>
            <p className="text-white font-semibold">{formatCurrency(property.minInvestment)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Available Shares</p>
            <p className="text-white font-semibold">{property.availableShares}/{property.totalShares}</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Funding Progress</span>
            <span>{progressPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <Button 
          className="w-full" 
          onClick={() => onViewDetails(property)}
        >
          View Details
        </Button>
      </div>
    </GlassCard>
  );
};

export { PropertyCard };
