import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Code,
  Zap,
  Shield,
  Users,
} from "lucide-react";

export default function Homepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white dark:bg-[#121212] z-50 border-b border-[#E5E5E5] dark:border-white/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#2596be] rounded-lg flex items-center justify-center">
                  <Code size={18} className="text-white" />
                </div>
                <span className="font-montserrat font-bold text-lg text-black dark:text-white">
                  OpenCart Specialist
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <a
                href="/services"
                className="font-montserrat font-semibold text-sm text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
              >
                Services
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-black dark:bg-white transition-all duration-200 group-hover:w-full group-hover:left-0"></span>
              </a>
              <a
                href="/portfolio"
                className="font-montserrat font-semibold text-sm text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
              >
                Portfolio
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-black dark:bg-white transition-all duration-200 group-hover:w-full group-hover:left-0"></span>
              </a>
              <a
                href="/about"
                className="font-montserrat font-semibold text-sm text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
              >
                About
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-black dark:bg-white transition-all duration-200 group-hover:w-full group-hover:left-0"></span>
              </a>
              <a
                href="/contact"
                className="font-montserrat font-semibold text-sm text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200 relative group"
              >
                Contact
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-black dark:bg-white transition-all duration-200 group-hover:w-full group-hover:left-0"></span>
              </a>
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block">
              <button className="bg-[#2596be] hover:bg-[#1e7a9a] active:bg-[#196b85] text-white font-montserrat font-semibold text-sm px-6 py-2 rounded-full transition-colors duration-200">
                Get Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="font-montserrat font-semibold text-xs tracking-widest flex flex-col items-center space-y-1 hover:opacity-70 active:opacity-50 transition-opacity duration-200"
              >
                <span className="text-black dark:text-white">MENU</span>
                <div className="w-6 h-px bg-black dark:bg-white"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-white dark:bg-[#121212] z-50">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-[#2596be] rounded-lg flex items-center justify-center">
                    <Code size={18} className="text-white" />
                  </div>
                  <span className="font-montserrat font-bold text-lg text-black dark:text-white">
                    OpenCart Specialist
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:opacity-70 active:opacity-50 transition-opacity duration-200"
                >
                  <X size={24} className="text-black dark:text-white" />
                </button>
              </div>
              <div className="space-y-6">
                <a
                  href="/services"
                  className="block font-montserrat font-semibold text-2xl text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Services
                </a>
                <a
                  href="/portfolio"
                  className="block font-montserrat font-semibold text-2xl text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Portfolio
                </a>
                <a
                  href="/about"
                  className="block font-montserrat font-semibold text-2xl text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  About
                </a>
                <a
                  href="/contact"
                  className="block font-montserrat font-semibold text-2xl text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Contact
                </a>
                <button className="bg-[#2596be] hover:bg-[#1e7a9a] text-white font-montserrat font-semibold text-sm px-6 py-2 rounded-full mt-8 transition-colors duration-200">
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Eyebrow */}
              <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase">
                — OPENCART EXPERTS
              </div>

              {/* Main Heading */}
              <h1 className="font-montserrat font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.9] text-black dark:text-white">
                Expert OpenCart
                <br />
                Development.
              </h1>

              {/* Support Copy */}
              <div className="max-w-[480px]">
                <p className="font-montserrat text-lg text-[#222222] dark:text-white leading-relaxed">
                  We specialize in custom OpenCart solutions, integrations, and
                  performance optimization for businesses of all sizes.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex items-center space-x-4">
                <button className="bg-[#2596be] hover:bg-[#1e7a9a] text-white font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
                  Start Your Project
                </button>
                <button className="group w-12 h-12 bg-[#F5F5F5] dark:bg-white/10 hover:bg-[#EEEEEE] dark:hover:bg-white/20 rounded-xl flex items-center justify-center transition-all duration-200">
                  <ArrowUpRight
                    size={20}
                    className="text-[#333333] dark:text-white group-hover:rotate-45 transition-transform duration-200"
                  />
                </button>
              </div>

              {/* Stats */}
              <div className="pt-8 grid grid-cols-3 gap-8">
                <div>
                  <div className="font-montserrat font-bold text-2xl text-black dark:text-white">
                    200+
                  </div>
                  <div className="font-montserrat text-sm text-[#666666] dark:text-white/80">
                    Projects Delivered
                  </div>
                </div>
                <div>
                  <div className="font-montserrat font-bold text-2xl text-black dark:text-white">
                    50+
                  </div>
                  <div className="font-montserrat text-sm text-[#666666] dark:text-white/80">
                    Happy Clients
                  </div>
                </div>
                <div>
                  <div className="font-montserrat font-bold text-2xl text-black dark:text-white">
                    5+
                  </div>
                  <div className="font-montserrat text-sm text-[#666666] dark:text-white/80">
                    Years Experience
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#2596be] to-[#1e7a9a] rounded-2xl p-8 text-white">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      <Code size={24} className="text-white" />
                    </div>
                    <div>
                      <div className="font-montserrat font-bold text-lg">
                        OpenCart 4.x
                      </div>
                      <div className="font-montserrat text-sm opacity-80">
                        Latest Version Support
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-montserrat text-sm">
                        Custom Extensions
                      </span>
                      <span className="font-montserrat font-semibold">✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-montserrat text-sm">
                        Performance Optimization
                      </span>
                      <span className="font-montserrat font-semibold">✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-montserrat text-sm">
                        API Integrations
                      </span>
                      <span className="font-montserrat font-semibold">✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-montserrat text-sm">
                        Migration Services
                      </span>
                      <span className="font-montserrat font-semibold">✓</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-[#FAFAFA] dark:bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-4">
              — OUR SERVICES
            </div>
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-black dark:text-white mb-6">
              Complete OpenCart Solutions
            </h2>
            <p className="font-montserrat text-lg text-[#666666] dark:text-white/80 max-w-[600px] mx-auto">
              From custom development to performance optimization, we provide
              end-to-end OpenCart services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Code,
                title: "Custom Development",
                description:
                  "Tailored OpenCart solutions built to your exact specifications and business needs.",
              },
              {
                icon: Zap,
                title: "Performance Optimization",
                description:
                  "Speed up your store with advanced optimization techniques and best practices.",
              },
              {
                icon: Shield,
                title: "Security & Updates",
                description:
                  "Keep your store secure with regular updates and security patches.",
              },
              {
                icon: Users,
                title: "Consultation & Support",
                description:
                  "Expert guidance and ongoing support for your OpenCart projects.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#242424] p-8 rounded-xl hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-[#2596be]/10 dark:bg-[#2596be]/20 rounded-xl flex items-center justify-center mb-6">
                  <service.icon size={24} className="text-[#2596be]" />
                </div>
                <h3 className="font-montserrat font-bold text-lg text-black dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="font-montserrat text-[#666666] dark:text-white/80 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/services"
              className="inline-flex items-center font-montserrat font-semibold text-sm text-[#2596be] hover:text-[#1e7a9a] transition-colors duration-200"
            >
              View All Services
              <ArrowRight size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-4">
              — OUR WORK
            </div>
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-black dark:text-white mb-6">
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Fashion E-commerce Platform",
                client: "StyleHub",
                category: "Custom Development",
                image:
                  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
              },
              {
                title: "Multi-vendor Marketplace",
                client: "TechMarket",
                category: "Marketplace Solution",
                image:
                  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
              },
              {
                title: "B2B Wholesale Portal",
                client: "IndustrialSupply",
                category: "B2B Integration",
                image:
                  "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
              },
            ].map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white dark:bg-[#1A1A1A] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-700 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <div className="p-6">
                    <div className="font-montserrat text-xs text-[#2596be] font-semibold uppercase tracking-wider mb-2">
                      {project.category}
                    </div>
                    <h3 className="font-montserrat font-bold text-lg text-black dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="font-montserrat text-[#666666] dark:text-white/80 text-sm">
                      {project.client}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/portfolio"
              className="inline-flex items-center font-montserrat font-semibold text-sm text-[#2596be] hover:text-[#1e7a9a] transition-colors duration-200"
            >
              View All Projects
              <ArrowRight size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#2596be]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-white mb-6">
            Ready to Start Your OpenCart Project?
          </h2>
          <p className="font-montserrat text-lg text-white/90 mb-8 max-w-[600px] mx-auto">
            Let's discuss your requirements and create a custom solution that
            drives your business forward.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white hover:bg-gray-100 text-[#2596be] font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
              Get Free Quote
            </button>
            <a
              href="/contact"
              className="inline-flex items-center font-montserrat font-semibold text-sm text-white hover:text-white/80 transition-colors duration-200"
            >
              Contact Us
              <ArrowRight size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap');
        
        .font-montserrat {
          font-family: 'Montserrat', sans-serif;
        }

        /* Animation for fade-in and slide up */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        section > div > div {
          animation: fadeInUp 0.4s ease-out;
        }

        /* Focus styles for accessibility */
        button:focus,
        a:focus {
          outline: 2px solid #2596be;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}
