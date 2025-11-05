import { useState } from "react";
import { ArrowRight, Menu, X, Code, Filter, ExternalLink } from "lucide-react";

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "E-commerce", "Marketplace", "B2B", "Migration"];

  const projects = [
    {
      id: 1,
      title: "Fashion E-commerce Platform",
      client: "StyleHub",
      category: "E-commerce",
      description:
        "A modern fashion e-commerce platform with advanced product filtering, wishlist functionality, and mobile-optimized checkout.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      technologies: [
        "OpenCart 4.0",
        "Custom Theme",
        "Payment Gateway",
        "Mobile App API",
      ],
      year: "2024",
      url: "#",
    },
    {
      id: 2,
      title: "Multi-vendor Marketplace",
      client: "TechMarket",
      category: "Marketplace",
      description:
        "Comprehensive multi-vendor marketplace with vendor management, commission tracking, and advanced analytics.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: [
        "OpenCart 3.0",
        "Multi-store",
        "Vendor Module",
        "Analytics",
      ],
      year: "2023",
      url: "#",
    },
    {
      id: 3,
      title: "B2B Wholesale Portal",
      client: "IndustrialSupply",
      category: "B2B",
      description:
        "B2B wholesale portal with bulk ordering, custom pricing tiers, and ERP integration.",
      image:
        "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop",
      technologies: [
        "OpenCart 4.0",
        "ERP Integration",
        "Custom Pricing",
        "Bulk Orders",
      ],
      year: "2024",
      url: "#",
    },
    {
      id: 4,
      title: "Electronics Store Migration",
      client: "GadgetWorld",
      category: "Migration",
      description:
        "Complete migration from WooCommerce to OpenCart with data preservation and SEO optimization.",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop",
      technologies: [
        "Data Migration",
        "SEO Preservation",
        "Performance Optimization",
      ],
      year: "2023",
      url: "#",
    },
    {
      id: 5,
      title: "Luxury Jewelry Store",
      client: "DiamondElite",
      category: "E-commerce",
      description:
        "High-end jewelry e-commerce store with 360° product viewer and virtual try-on features.",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop",
      technologies: [
        "OpenCart 4.0",
        "360° Viewer",
        "AR Integration",
        "Premium Theme",
      ],
      year: "2024",
      url: "#",
    },
    {
      id: 6,
      title: "Food Delivery Marketplace",
      client: "FoodieHub",
      category: "Marketplace",
      description:
        "Restaurant marketplace with real-time order tracking, delivery management, and rating system.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
      technologies: [
        "OpenCart 3.0",
        "Real-time Tracking",
        "Delivery API",
        "Mobile Responsive",
      ],
      year: "2023",
      url: "#",
    },
  ];

  const filteredProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white dark:bg-[#121212] z-50 border-b border-[#E5E5E5] dark:border-white/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#2596be] rounded-lg flex items-center justify-center">
                  <Code size={18} className="text-white" />
                </div>
                <span className="font-montserrat font-bold text-lg text-black dark:text-white">
                  OpenCart Specialist
                </span>
              </a>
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
                className="font-montserrat font-semibold text-sm text-black dark:text-white relative"
              >
                Portfolio
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black dark:bg-white"></span>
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
                <a href="/" className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-[#2596be] rounded-lg flex items-center justify-center">
                    <Code size={18} className="text-white" />
                  </div>
                  <span className="font-montserrat font-bold text-lg text-black dark:text-white">
                    OpenCart Specialist
                  </span>
                </a>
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
                  className="block font-montserrat font-semibold text-2xl text-black dark:text-white"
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
      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[800px] mx-auto">
            {/* Breadcrumb */}
            <div className="font-montserrat text-sm text-[#8B8B8B] dark:text-white/80 mb-6">
              <a
                href="/"
                className="hover:text-[#2596be] transition-colors duration-200"
              >
                Home
              </a>
              <span className="mx-2">/</span>
              <span>Portfolio</span>
            </div>

            {/* Eyebrow */}
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-6">
              — OUR WORK
            </div>

            {/* Main Heading */}
            <h1 className="font-montserrat font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.9] text-black dark:text-white mb-6">
              Featured
              <br />
              Projects.
            </h1>

            {/* Support Copy */}
            <p className="font-montserrat text-lg text-[#222222] dark:text-white leading-relaxed mb-8">
              Explore our portfolio of successful OpenCart projects across
              various industries and business models.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-[#FAFAFA] dark:bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`font-montserrat font-semibold text-sm px-6 py-2 rounded-full transition-colors duration-200 ${
                  selectedFilter === filter
                    ? "bg-[#2596be] text-white"
                    : "bg-white dark:bg-[#242424] text-[#666666] dark:text-white/80 hover:bg-[#2596be] hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#2596be] text-white font-montserrat text-xs font-semibold px-3 py-1 rounded-full">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="w-8 h-8 bg-white dark:bg-[#242424] rounded-full flex items-center justify-center">
                        <ExternalLink size={16} className="text-[#2596be]" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-montserrat font-bold text-lg text-black dark:text-white">
                        {project.title}
                      </h3>
                      <span className="font-montserrat text-xs text-[#8B8B8B] dark:text-white/60">
                        {project.year}
                      </span>
                    </div>
                    <p className="font-montserrat text-sm text-[#666666] dark:text-white/80 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                          key={index}
                          className="bg-[#F5F5F5] dark:bg-[#2A2A2A] text-[#666666] dark:text-white/80 font-montserrat text-xs px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-[#8B8B8B] dark:text-white/60 font-montserrat text-xs">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-montserrat text-sm text-[#8B8B8B] dark:text-white/80">
                        {project.client}
                      </span>
                      <button className="group flex items-center font-montserrat font-semibold text-sm text-[#2596be] hover:text-[#1e7a9a] transition-colors duration-200">
                        View Details
                        <ArrowRight
                          size={16}
                          className="ml-1 group-hover:translate-x-1 transition-transform duration-200"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#2596be]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-montserrat text-lg text-white/90 mb-8 max-w-[600px] mx-auto">
            Let's create something amazing together. Get in touch to discuss
            your OpenCart project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white hover:bg-gray-100 text-[#2596be] font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
              Start Your Project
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
