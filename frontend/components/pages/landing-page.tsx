import React from 'react';
import { TrendingUp, Search, DollarSign, Home, Shield, Globe, Zap, Eye, ArrowRight, CheckCircle, X, Share2, Users, Camera, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';
import Image from 'next/image';

interface LandingPageProps {
  setCurrentPage: (page: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ setCurrentPage }) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black animate-fade-in mt-16 md:mt-20 lg:mt-8">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          {/* Glassmorphism Container for Hero - Hidden on mobile/tablet */}
          <div className="hidden lg:block backdrop-blur-sm bg-white/5 border border-white/10 rounded-3xl px-16 py-4 h-full">
            <div className="h-full flex items-center">
              <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
                {/* Left side - Text content */}
                <div className="space-y-8 text-center lg:text-left animate-slide-in-left">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                    Own a Slice of
                    <span className="text-yellow-500 block">Real Estate with Crypto</span>
                  </h1>

                  <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                    Fractional property ownership made <span className="text-yellow-500 font-semibold">simple</span>,
                    <span className="text-green-400 font-semibold"> secure</span>, and <span className="text-blue-400 font-semibold">affordable</span>.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center">
                    <Button
                      size="default"
                      className="px-6 py-3 text-base font-bold rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg animate-bounce-subtle"
                      onClick={() => setCurrentPage('signup')}
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Start Investing
                    </Button>
                    <Button
                      variant="outline"
                      size="default"
                      className="px-6 py-3 text-base font-semibold rounded-full transform hover:scale-105 transition-all duration-300"
                      onClick={() => setCurrentPage('marketplace')}
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Browse Properties
                    </Button>
                  </div>
                </div>

                {/* Right side - Hero image */}
                <div className="relative flex justify-center lg:justify-center animate-slide-in-right">
                  <div className="relative w-full max-w-sm">
                    <Image
                      src="/home.png"
                      alt="Modern real estate property"
                      width={400}
                      height={400}
                      className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                      priority
                    />
                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-500/20 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Layout - No glassmorphism */}
          <div className="lg:hidden h-full flex items-center py-4 mt-8 md:mt-16">
            <div className="w-full space-y-12">
              {/* Text content */}
              <div className="space-y-8 text-center animate-slide-in-left">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                  Own a Slice of
                  <span className="text-yellow-500 block">Real Estate with Crypto</span>
                </h1>

                <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
                  Fractional property ownership made <span className="text-yellow-500 font-semibold">simple</span>,
                  <span className="text-green-400 font-semibold"> secure</span>, and <span className="text-blue-400 font-semibold">affordable</span>.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg"
                    onClick={() => setCurrentPage('signup')}
                  >
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Start Investing
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto px-4 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full transform hover:scale-105 transition-all duration-300"
                    onClick={() => setCurrentPage('marketplace')}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Browse Properties
                  </Button>
                </div>
              </div>

              {/* Hero image */}
              <div className="relative flex justify-center animate-slide-in-right">
                <div className="relative w-full max-w-xs sm:max-w-sm">
                  <Image
                    src="/home.png"
                    alt="Modern real estate property"
                    width={300}
                    height={300}
                    className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-500/20 rounded-full blur-xl animate-pulse"></div>
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 lg:py-32 bg-black animate-fade-in-up">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content - First on mobile/tablet, left on desktop */}
            <div className="text-center lg:text-left animate-slide-in-right order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
                Why Choose <span className="text-yellow-500">HomeSlice</span>?
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 mb-12">
                Experience the future of real estate investment with cutting-edge technology
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-stagger-in">
                {[
                  {
                    icon: DollarSign,
                    title: "Low Barrier Entry",
                    description: "Start investing in premium real estate with as little as $100 using popular cryptocurrencies."
                  },
                  {
                    icon: Eye,
                    title: "Transparent Blockchain Records",
                    description: "All transactions secured by Stellar blockchain with full transparency and immutable records."
                  },
                  {
                    icon: Globe,
                    title: "Global Access",
                    description: "Invest in properties worldwide from anywhere, breaking down geographical investment barriers."
                  },
                  {
                    icon: Zap,
                    title: "Instant Liquidity",
                    description: "Trade your property shares instantly on our platform without traditional real estate delays."
                  }
                ].map((feature, index) => (
                  <GlassCard key={index} className="p-6 text-center hover:scale-105 transition-transform duration-500 group hover:shadow-2xl hover:shadow-yellow-500/20">
                    <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                      <feature.icon className="w-8 h-8 text-yellow-500" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-3 group-hover:text-yellow-500 transition-colors duration-300">{feature.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{feature.description}</p>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* Image - Second on mobile/tablet, left on desktop */}
            <div className="flex justify-center lg:justify-start animate-slide-in-left order-2 lg:order-1">
              <div className="hidden md:block backdrop-blur-sm bg-white/5 border border-white/10 rounded-3xl p-8">
                <Image
                  src="/home2-removebg-preview.png"
                  alt="Real estate features"
                  width={300}
                  height={300}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              {/* Mobile version without glassmorphism */}
              <div className="md:hidden">
                <Image
                  src="/home2-removebg-preview.png"
                  alt="Real estate features"
                  width={250}
                  height={250}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-20 lg:py-32 bg-black animate-fade-in-up">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-36 h-36 bg-green-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-28 h-28 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content - First on mobile/tablet, left on desktop */}
            <div className="text-center lg:text-left animate-slide-in-left order-1">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
                How It <span className="text-yellow-500">Works</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 mb-12">
                Get started with real estate investing in just three simple steps
              </p>

              <div className="grid grid-cols-1 gap-8">
                {[
                  {
                    step: "01",
                    title: "Browse Properties",
                    description: "Explore our curated selection of premium real estate properties from around the world.",
                    icon: Search
                  },
                  {
                    step: "02",
                    title: "Invest with Crypto",
                    description: "Use your favorite cryptocurrency to purchase fractional shares starting from just $100.",
                    icon: DollarSign
                  },
                  {
                    step: "03",
                    title: "Own a Fraction & Earn Returns",
                    description: "Receive monthly rental income and benefit from property appreciation over time.",
                    icon: TrendingUp
                  }
                ].map((step, index) => (
                  <div key={index} className="flex items-center space-x-6 group">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <step.icon className="w-8 h-8 text-black" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-xs">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-500 transition-colors duration-300">{step.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image - Second on mobile/tablet, right on desktop */}
            <div className="flex justify-center lg:justify-end animate-slide-in-right order-2">
              <div className="hidden md:block backdrop-blur-sm bg-white/5 border border-white/10 rounded-3xl p-8">
                <Image
                  src="/home3-removebg-preview.png"
                  alt="How it works process"
                  width={300}
                  height={300}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              {/* Mobile version without glassmorphism */}
              <div className="md:hidden">
                <Image
                  src="/home3-removebg-preview.png"
                  alt="How it works process"
                  width={250}
                  height={250}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="relative py-20 lg:py-32 bg-black animate-fade-in-up">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-16 left-16 w-44 h-44 bg-orange-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-16 right-16 w-32 h-32 bg-cyan-500 rounded-full blur-3xl"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content - First on mobile/tablet, right on desktop */}
            <div className="text-center lg:text-left animate-slide-in-right order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
                Why Choose <span className="text-yellow-500">HomeSlice</span>?
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 mb-12">
                See how we're revolutionizing real estate investment
              </p>

              <div className="max-w-2xl">
                <GlassCard className="overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-700">
                    <div className="p-6 text-center">
                      <h3 className="text-lg font-bold text-gray-400 mb-4">Traditional Real Estate</h3>
                      <div className="space-y-3">
                        {[
                          "High minimum investment ($50K+)",
                          "Complex paperwork & processes",
                          "Limited geographic access",
                          "Illiquid investments"
                        ].map((item, index) => (
                          <div key={index} className="flex items-center text-gray-400">
                            <X className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 text-center bg-yellow-500/5">
                      <h3 className="text-lg font-bold text-yellow-500 mb-4">HomeSlice Platform</h3>
                      <div className="space-y-3">
                        {[
                          "Start with just $100",
                          "Simple, secure crypto transactions",
                          "Global property access",
                          "Instant liquidity & trading"
                        ].map((item, index) => (
                          <div key={index} className="flex items-center text-white">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-sm font-medium">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>

            {/* Image - Second on mobile/tablet, left on desktop */}
            <div className="flex justify-center lg:justify-start animate-slide-in-left order-2 lg:order-1">
              <div className="hidden md:block backdrop-blur-sm bg-white/5 border border-white/10 rounded-3xl p-8">
                <Image
                  src="/home4-removebg-preview.png"
                  alt="Why choose us comparison"
                  width={300}
                  height={300}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              {/* Mobile version without glassmorphism */}
              <div className="md:hidden">
                <Image
                  src="/home4-removebg-preview.png"
                  alt="Why choose us comparison"
                  width={250}
                  height={250}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 lg:py-32 bg-black animate-fade-in-up">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Glassmorphism Container for CTA */}
          <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-12 left-12 w-48 h-48 bg-yellow-500 rounded-full blur-3xl"></div>
              <div className="absolute bottom-12 right-12 w-40 h-40 bg-pink-500 rounded-full blur-3xl"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
            </div>

            <div className="relative text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
                Start Your Real Estate Journey <span className="text-yellow-500">Today</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Join thousands of investors who are already building wealth through fractional real estate ownership
              </p>
              <div className="flex justify-center">
                <Button
                  size="md"
                  className="px-8 py-4 text-lg font-bold rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl animate-bounce-subtle"
                  onClick={() => setCurrentPage('signup')}
                >
                  <TrendingUp className="w-5 h-5 mr-3" />
                  Join Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-black" />
                </div>
                <span className="text-2xl font-bold text-white">HomeSlice</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Revolutionizing real estate investment through blockchain technology and fractional ownership.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300 cursor-pointer group">
                  <Share2 className="w-5 h-5 text-gray-400 group-hover:text-black" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300 cursor-pointer group">
                  <Users className="w-5 h-5 text-gray-400 group-hover:text-black" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300 cursor-pointer group">
                  <Camera className="w-5 h-5 text-gray-400 group-hover:text-black" />
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300 cursor-pointer group">
                  <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-black" />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
              <ul className="space-y-4">
                <li>
                  <button
                    onClick={() => scrollToSection('features')}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('how-it-works')}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-left"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setCurrentPage('marketplace')}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-left"
                  >
                    Properties
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('why-us')}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300 text-left"
                  >
                    Pricing
                  </button>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Legal</h3>
              <ul className="space-y-4">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Disclaimer', 'FAQs'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-yellow-500" />
                  <span className="text-gray-400">info@homeslice.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-yellow-500" />
                  <span className="text-gray-400">+254 712 123-567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-yellow-500" />
                  <span className="text-gray-400">Kisumu, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 HomeSlice. All rights reserved. | Powered by Stellar Blockchain
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export { LandingPage };