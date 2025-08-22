import React from 'react';
import { TrendingUp, Search, DollarSign, Home, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';

interface LandingPageProps {
  setCurrentPage: (page: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-yellow-500/5 to-orange-500/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="space-y-8">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-tight">
                Own Real Estate,
                <span className="text-yellow-500 block">One Slice at a Time</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Invest in premium real estate with <span className="text-yellow-500 font-semibold">crypto payments</span>. 
                Start building your portfolio with <span className="text-green-400 font-semibold">blockchain security</span>.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                size="lg" 
                className="px-12 py-6 text-xl font-bold transform hover:scale-105 transition-all duration-300" 
                onClick={() => setCurrentPage('signup')}
              >
                <TrendingUp className="w-6 h-6 mr-3" />
                Start Investing
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-12 py-6 text-xl font-semibold transform hover:scale-105 transition-all duration-300" 
                onClick={() => setCurrentPage('marketplace')}
              >
                <Search className="w-6 h-6 mr-3" />
                Browse Properties
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-6xl mx-auto">
              {[
                {
                  icon: Shield,
                  title: "Blockchain Security",
                  description: "All transactions secured by Stellar blockchain technology with full transparency and immutable records."
                },
                {
                  icon: DollarSign,
                  title: "Low Minimum Investment",
                  description: "Start investing in premium real estate with as little as $100 using popular cryptocurrencies."
                },
                {
                  icon: TrendingUp,
                  title: "Passive Income",
                  description: "Earn monthly rental income and benefit from property appreciation with professionally managed assets."
                }
              ].map((feature, index) => (
                <GlassCard key={index} className="p-8 text-center hover:scale-105 transition-transform duration-300">
                  <feature.icon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </GlassCard>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
              {[
                { label: "Min Investment", value: "100 USDC", icon: DollarSign },
                { label: "Avg Returns", value: "9.8%", icon: TrendingUp },
                { label: "Properties", value: "15+", icon: Home },
                { label: "Blockchain", value: "Stellar", icon: Shield }
              ].map((stat, index) => (
                <GlassCard key={index} className="text-center p-6 hover:scale-105 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export { LandingPage };
