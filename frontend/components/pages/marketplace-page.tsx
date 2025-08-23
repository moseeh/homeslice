import React, { useState, useMemo } from 'react';
import { Search, Filter, X } from 'lucide-react';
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
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [yieldRange, setYieldRange] = useState('all');
  const [displayedProperties, setDisplayedProperties] = useState(6);

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
    setCurrentPage('property-detail');
  };

  // Filter properties based on search and filters
  const filteredProperties = useMemo(() => {
    let filtered = mockProperties;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.propertyType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter(property =>
        property.propertyType.toLowerCase() === selectedType.toLowerCase()
      );
    }

    // Price filter
    if (priceRange !== 'all') {
      filtered = filtered.filter(property => {
        const price = property.pricePerShare;
        switch (priceRange) {
          case 'under-100': return price < 100;
          case '100-500': return price >= 100 && price <= 500;
          case '500-1000': return price >= 500 && price <= 1000;
          case 'over-1000': return price > 1000;
          default: return true;
        }
      });
    }

    // Yield filter
    if (yieldRange !== 'all') {
      filtered = filtered.filter(property => {
        const yield_ = property.rentalYield;
        switch (yieldRange) {
          case 'under-5': return yield_ < 5;
          case '5-8': return yield_ >= 5 && yield_ <= 8;
          case '8-12': return yield_ >= 8 && yield_ <= 12;
          case 'over-12': return yield_ > 12;
          default: return true;
        }
      });
    }

    return filtered;
  }, [searchTerm, selectedType, priceRange, yieldRange]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('all');
    setPriceRange('all');
    setYieldRange('all');
  };

  const loadMoreProperties = () => {
    setDisplayedProperties(prev => prev + 6);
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
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search properties by location, type, or name..."
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-6 py-3 border border-gray-700 rounded-lg text-white transition-colors ${
              showFilters ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">Filter Properties</h3>
              <button
                onClick={clearFilters}
                className="text-yellow-500 hover:text-yellow-400 text-sm flex items-center"
              >
                <X className="w-4 h-4 mr-1" />
                Clear All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Property Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Property Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="all">All Types</option>
                  <option value="apartment">Apartment</option>
                  <option value="office">Office</option>
                  <option value="retail">Retail</option>
                  <option value="warehouse">Warehouse</option>
                </select>
              </div>

              {/* Price Range Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Price per Share</label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="all">All Prices</option>
                  <option value="under-100">Under $100</option>
                  <option value="100-500">$100 - $500</option>
                  <option value="500-1000">$500 - $1,000</option>
                  <option value="over-1000">Over $1,000</option>
                </select>
              </div>

              {/* Yield Range Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Rental Yield</label>
                <select
                  value={yieldRange}
                  onChange={(e) => setYieldRange(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="all">All Yields</option>
                  <option value="under-5">Under 5%</option>
                  <option value="5-8">5% - 8%</option>
                  <option value="8-12">8% - 12%</option>
                  <option value="over-12">Over 12%</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-400">
            Showing {Math.min(displayedProperties, filteredProperties.length)} of {filteredProperties.length} properties
          </p>
          {(searchTerm || selectedType !== 'all' || priceRange !== 'all' || yieldRange !== 'all') && (
            <p className="text-yellow-500 text-sm">Filters applied</p>
          )}
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {filteredProperties.slice(0, displayedProperties).map(property => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>

            {/* Load More */}
            {displayedProperties < filteredProperties.length && (
              <div className="text-center">
                <button
                  onClick={loadMoreProperties}
                  className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition-colors"
                >
                  Load More Properties ({filteredProperties.length - displayedProperties} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No properties found</h3>
              <p>Try adjusting your search criteria or filters</p>
            </div>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export { MarketplacePage };
