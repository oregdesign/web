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
  Database,
  Globe,
  Puzzle,
  Wrench,
} from "lucide-react";

export default function ServicesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Code,
      title: "Custom OpenCart Development",
      description:
        "Tailored OpenCart solutions built from the ground up to meet your unique business requirements and specifications.",
      features: [
        "Custom theme development",
        "Bespoke module creation",
        "Advanced functionality implementation",
        "Third-party system integration",
      ],
      pricing: "Starting from $2,500",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description:
        "Boost your OpenCart store's speed and performance with our advanced optimization techniques and best practices.",
      features: [
        "Database query optimization",
        "Image compression & CDN setup",
        "Caching implementation",
        "Code optimization & minification",
      ],
      pricing: "Starting from $800",
    },
    {
      icon: Shield,
      title: "Security & Maintenance",
      description:
        "Keep your OpenCart store secure and up-to-date with our comprehensive security and maintenance services.",
      features: [
        "Regular security audits",
        "OpenCart version updates",
        "Security patch implementation",
        "Backup & disaster recovery",
      ],
      pricing: "Starting from $200/month",
    },
    {
      icon: Database,
      title: "Migration Services",
      description:
        "Seamlessly migrate your existing e-commerce store to OpenCart with zero data loss and minimal downtime.",
      features: [
        "Data migration from any platform",
        "Theme & design conversion",
        "SEO preservation",
        "Testing & quality assurance",
      ],
      pricing: "Starting from $1,500",
    },
    {
      icon: Globe,
      title: "Multi-store Setup",
      description:
        "Expand your business with multi-store OpenCart configurations for different markets, languages, or brands.",
      features: [
        "Multiple store configuration",
        "Shared inventory management",
        "Centralized administration",
        "Currency & language setup",
      ],
      pricing: "Starting from $1,200",
    },
    {
      icon: Puzzle,
      title: "Extension Development",
      description:
        "Custom OpenCart extensions and modules designed to extend your store's functionality and capabilities.",
      features: [
        "Payment gateway integration",
        "Shipping method modules",
        "Marketing & SEO extensions",
        "Admin panel enhancements",
      ],
      pricing: "Starting from $600",
    },
    {
      icon: Wrench,
      title: "API Integration",
      description:
        "Connect your OpenCart store with external systems, services, and platforms through custom API integrations.",
      features: [
        "ERP system integration",
        "CRM connectivity",
        "Marketing automation",
        "Inventory management systems",
      ],
      pricing: "Starting from $900",
    },
    {
      icon: Users,
      title: "Consultation & Support",
      description:
        "Expert guidance and ongoing technical support to ensure your OpenCart store operates at peak performance.",
      features: [
        "Technical consultation",
        "24/7 emergency support",
        "Performance monitoring",
        "Strategic planning sessions",
      ],
      pricing: "Starting from $150/hour",
    },
  ];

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
                className="font-montserrat font-semibold text-sm text-black dark:text-white relative"
              >
                Services
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black dark:bg-white"></span>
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
                  className="block font-montserrat font-semibold text-2xl text-black dark:text-white"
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
      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[800px] mx-auto">
            {/* Breadcrumb */}
            <div className="font-montserrat text-sm text-[#8B8B8B] dark:text-white/80 mb-6">
              <a
                href="/"
                className="hover:text-[#FF5722] transition-colors duration-200"
              >
                Home
              </a>
              <span className="mx-2">/</span>
              <span>Services</span>
            </div>

            {/* Eyebrow */}
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-6">
              — OUR SERVICES
            </div>

            {/* Main Heading */}
            <h1 className="font-montserrat font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.9] text-black dark:text-white mb-6">
              Complete OpenCart
              <br />
              Solutions.
            </h1>

            {/* Support Copy */}
            <p className="font-montserrat text-lg text-[#222222] dark:text-white leading-relaxed mb-8">
              From custom development to performance optimization, we provide
              comprehensive OpenCart services to help your e-commerce business
              thrive.
            </p>

            {/* CTA */}
            <button className="bg-[#2596be] hover:bg-[#1e7a9a] text-white font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
              Start Your Project
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-[#FAFAFA] dark:bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#242424] rounded-2xl p-8 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-[#2596be]/10 dark:bg-[#2596be]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <service.icon size={24} className="text-[#2596be]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-montserrat font-bold text-xl text-black dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="font-montserrat text-[#666666] dark:text-white/80 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center space-x-3"
                    >
                      <div className="w-1.5 h-1.5 bg-[#FF5722] rounded-full"></div>
                      <span className="font-montserrat text-sm text-[#666666] dark:text-white/80">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5] dark:border-white/20">
                  <div className="font-montserrat font-semibold text-sm text-[#2596be]">
                    {service.pricing}
                  </div>
                  <button className="group flex items-center font-montserrat font-semibold text-sm text-black dark:text-white hover:text-[#2596be] dark:hover:text-[#2596be] transition-colors duration-200">
                    Learn More
                    <ArrowRight
                      size={16}
                      className="ml-1 group-hover:translate-x-1 transition-transform duration-200"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-4">
              — OUR PROCESS
            </div>
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-black dark:text-white mb-6">
              How We Work
            </h2>
            <p className="font-montserrat text-lg text-[#666666] dark:text-white/80 max-w-[600px] mx-auto">
              Our proven process ensures successful project delivery and
              exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description:
                  "We analyze your requirements and business goals to create the perfect solution.",
              },
              {
                step: "02",
                title: "Planning",
                description:
                  "Detailed project planning with timelines, milestones, and resource allocation.",
              },
              {
                step: "03",
                title: "Development",
                description:
                  "Expert development using best practices and the latest OpenCart technologies.",
              },
              {
                step: "04",
                title: "Launch & Support",
                description:
                  "Seamless deployment with ongoing support and maintenance services.",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#2596be]/10 dark:bg-[#2596be]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="font-montserrat font-bold text-lg text-[#2596be]">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-montserrat font-bold text-lg text-black dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="font-montserrat text-[#666666] dark:text-white/80 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#2596be]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-white mb-6">
            Ready to Discuss Your Project?
          </h2>
          <p className="font-montserrat text-lg text-white/90 mb-8 max-w-[600px] mx-auto">
            Get in touch with our OpenCart experts and let's create something
            amazing together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white hover:bg-gray-100 text-[#2596be] font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
              Get Free Consultation
            </button>
            <a
              href="/portfolio"
              className="inline-flex items-center font-montserrat font-semibold text-sm text-white hover:text-white/80 transition-colors duration-200"
            >
              View Our Work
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
