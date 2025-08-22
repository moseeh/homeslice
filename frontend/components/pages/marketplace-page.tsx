import React from 'react';
import { Search, Filter } from 'lucide-react';
import { PropertyCard } from '@/components/property-card';
import { Property } from '@/lib/types';
import { mockProperties } from '@/lib/mock-data';

interface MarketplacePageProps {
  setSelectedProperty: (property: Property) => void;
  setCurrentPage: (page: string) => void;
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({ 
  setSelectedProperty, 
  setCurrentPage 
}) => {
  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
    setCurrentPage('property-detail');
  };

  return (
    <div className="bg-black min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Property Marketplace</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover premium real estate investment opportunities backed by blockchain technology
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search properties by location, type, or name..."
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
          <button className="flex items-center px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white hover:bg-gray-700 transition-colors">
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </button>
        </div>

        {/* Property Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mockProperties.map(property => (
            <PropertyCard
              key={property.id}
              property={property}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <button className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition-colors">
            Load More Properties
          </button>
        </div>
      </div>
    </div>
  );
};

export { MarketplacePage };
