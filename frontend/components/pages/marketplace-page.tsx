import React, { useState, useMemo } from 'react';
import { Search, Filter, X, ChevronDown } from 'lucide-react';
import { PropertyCard } from '@/components/property-card';
import { Property } from '@/lib/types';
import { mockProperties } from '@/lib/mock-data';

interface MarketplacePageProps {
  setSelectedProperty: (property: Property) => void;
  setCurrentPage: (page: string) => void;
}

interface FilterState {
  propertyType: string;
  location: string;
  minInvestment: number;
  maxInvestment: number;
  minReturn: number;
  sortBy: string;
}

const MarketplacePage: React.FC<MarketplacePageProps> = ({
  setSelectedProperty,
  setCurrentPage
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    propertyType: '',
    location: '',
    minInvestment: 0,
    maxInvestment: 10000,
    minReturn: 0,
    sortBy: 'totalValue'
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [yieldRange, setYieldRange] = useState('all');
  const [displayedProperties, setDisplayedProperties] = useState(6);

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
    setCurrentPage('property-detail');
  };

  // Get unique values for filter options
  const propertyTypes = [...new Set(mockProperties.map(p => p.propertyType))];
  const locations = [...new Set(mockProperties.map(p => p.location))];

  // Filter and search logic
  const filteredProperties = useMemo(() => {
    let filtered = mockProperties.filter(property => {
      // Search filter
      const matchesSearch = searchQuery === '' ||
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.propertyType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Property type filter
      const matchesType = filters.propertyType === '' || property.propertyType === filters.propertyType;

      // Location filter
      const matchesLocation = filters.location === '' || property.location === filters.location;

      // Investment range filter
      const matchesInvestment = property.minInvestment >= filters.minInvestment &&
        property.minInvestment <= filters.maxInvestment;

      // Return filter
      const matchesReturn = property.expectedReturn >= filters.minReturn;

      return matchesSearch && matchesType && matchesLocation && matchesInvestment && matchesReturn;
    });

    // Sort properties
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'totalValue':
          return b.totalValue - a.totalValue;
        case 'expectedReturn':
          return b.expectedReturn - a.expectedReturn;
        case 'minInvestment':
          return a.minInvestment - b.minInvestment;
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, filters]);

  const clearFilters = () => {
    setFilters({
      propertyType: '',
      location: '',
      minInvestment: 0,
      maxInvestment: 10000,
      minReturn: 0,
      sortBy: 'totalValue'
    });
    setSearchQuery('');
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
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-6 py-3 border border-gray-700 rounded-lg text-white transition-colors ${
              showFilters ? 'bg-yellow-500 text-black' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            <Filter className="w-5 h-5 mr-2" />
            Filters
            <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">Filter Properties</h3>
              <button
                type="button"
                onClick={clearFilters}
                className="text-yellow-500 hover:text-yellow-400 text-sm flex items-center"
              >
                <X className="w-4 h-4 mr-1" />
                Clear All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Property Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Property Type</label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => setFilters({...filters, propertyType: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="">All Types</option>
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="">All Locations</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Min Investment Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Min Investment: ${filters.minInvestment}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="50"
                  value={filters.minInvestment}
                  onChange={(e) => setFilters({...filters, minInvestment: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Sort By Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Sort By</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="totalValue">Total Value (High to Low)</option>
                  <option value="expectedReturn">Expected Return (High to Low)</option>
                  <option value="minInvestment">Min Investment (Low to High)</option>
                  <option value="alphabetical">Name (A to Z)</option>
                </select>
              </div>
            </div>

            {/* Additional Filters Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {/* Expected Return Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Min Expected Return: {filters.minReturn}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.5"
                  value={filters.minReturn}
                  onChange={(e) => setFilters({...filters, minReturn: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Max Investment Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Max Investment: ${filters.maxInvestment}
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={filters.maxInvestment}
                  onChange={(e) => setFilters({...filters, maxInvestment: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>
        )}

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-400">
            Showing {filteredProperties.length} of {mockProperties.length} properties
            {searchQuery && (
              <span className="ml-2">
                for "<span className="text-yellow-500">{searchQuery}</span>"
              </span>
            )}
          </p>
          {(searchQuery || Object.values(filters).some(v => v !== '' && v !== 0 && v !== 'totalValue' && v !== 10000)) && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-yellow-500 hover:text-yellow-400 text-sm"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredProperties.map(property => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No properties found</h3>
              <p>Try adjusting your search criteria or filters to find more properties.</p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Load More - Only show if there are results */}
        {filteredProperties.length > 0 && filteredProperties.length >= 6 && (
          <div className="text-center">
            <button
              type="button"
              className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Load More Properties
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export { MarketplacePage };
