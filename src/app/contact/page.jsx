import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Code,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // You can add form submission logic here
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "hello@opencartspecialist.com",
      description: "Get in touch via email",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri 9AM-6PM EST",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "123 Business Ave, Suite 100",
      description: "New York, NY 10001",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "9:00 AM - 6:00 PM EST",
      description: "Monday - Friday",
    },
  ];

  const budgetOptions = [
    "Under $5,000",
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    "$25,000 - $50,000",
    "$50,000+",
    "Not sure yet",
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
                className="font-montserrat font-semibold text-sm text-black dark:text-white relative"
              >
                Contact
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black dark:bg-white"></span>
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
                  className="block font-montserrat font-semibold text-2xl text-black dark:text-white"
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
              <span>Contact</span>
            </div>

            {/* Eyebrow */}
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-6">
              — GET IN TOUCH
            </div>

            {/* Main Heading */}
            <h1 className="font-montserrat font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.9] text-black dark:text-white mb-6">
              Let's Start Your
              <br />
              Project.
            </h1>

            {/* Support Copy */}
            <p className="font-montserrat text-lg text-[#222222] dark:text-white leading-relaxed mb-8">
              Ready to transform your e-commerce vision into reality? Get in
              touch with our OpenCart specialists and let's discuss your
              project.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[#FAFAFA] dark:bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#242424] p-6 rounded-xl text-center hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-[#2596be]/10 dark:bg-[#2596be]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon size={24} className="text-[#2596be]" />
                </div>
                <h3 className="font-montserrat font-bold text-lg text-black dark:text-white mb-2">
                  {info.title}
                </h3>
                <p className="font-montserrat font-semibold text-[#2596be] text-sm mb-1">
                  {info.details}
                </p>
                <p className="font-montserrat text-[#666666] dark:text-white/80 text-xs">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Form */}
            <div>
              <div className="mb-8">
                <h2 className="font-montserrat font-bold text-3xl text-black dark:text-white mb-4">
                  Send us a message
                </h2>
                <p className="font-montserrat text-[#666666] dark:text-white/80">
                  Fill out the form below and we'll get back to you within 24
                  hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-montserrat font-semibold text-sm text-black dark:text-white mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E5E5E5] dark:border-white/20 rounded-lg font-montserrat text-sm bg-white dark:bg-[#242424] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2596be] focus:border-transparent transition-colors duration-200"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-montserrat font-semibold text-sm text-black dark:text-white mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E5E5E5] dark:border-white/20 rounded-lg font-montserrat text-sm bg-white dark:bg-[#242424] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2596be] focus:border-transparent transition-colors duration-200"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="company"
                      className="block font-montserrat font-semibold text-sm text-black dark:text-white mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E5E5E5] dark:border-white/20 rounded-lg font-montserrat text-sm bg-white dark:bg-[#242424] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2596be] focus:border-transparent transition-colors duration-200"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="budget"
                      className="block font-montserrat font-semibold text-sm text-black dark:text-white mb-2"
                    >
                      Project Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-[#E5E5E5] dark:border-white/20 rounded-lg font-montserrat text-sm bg-white dark:bg-[#242424] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2596be] focus:border-transparent transition-colors duration-200"
                    >
                      <option value="">Select budget range</option>
                      {budgetOptions.map((option, index) => (
                        <option key={index} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-montserrat font-semibold text-sm text-black dark:text-white mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#E5E5E5] dark:border-white/20 rounded-lg font-montserrat text-sm bg-white dark:bg-[#242424] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2596be] focus:border-transparent transition-colors duration-200 resize-none"
                    placeholder="Tell us about your project requirements, goals, and any specific features you need..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center bg-[#2596be] hover:bg-[#1e7a9a] text-white font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200"
                >
                  Send Message
                  <Send size={16} className="ml-2" />
                </button>
              </form>
            </div>

            {/* Right Column - Additional Info */}
            <div className="lg:pl-8">
              <div className="bg-[#2596be] rounded-2xl p-8 text-white">
                <h3 className="font-montserrat font-bold text-xl mb-6">
                  Why Choose Us?
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-montserrat font-semibold text-sm mb-1">
                        OpenCart Experts
                      </h4>
                      <p className="font-montserrat text-sm opacity-90">
                        Specialized knowledge in OpenCart development and
                        e-commerce best practices.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-montserrat font-semibold text-sm mb-1">
                        Fast Response Time
                      </h4>
                      <p className="font-montserrat text-sm opacity-90">
                        We respond to all inquiries within 24 hours, usually
                        much faster.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-montserrat font-semibold text-sm mb-1">
                        Custom Solutions
                      </h4>
                      <p className="font-montserrat text-sm opacity-90">
                        Tailored solutions designed specifically for your
                        business needs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <h4 className="font-montserrat font-semibold text-sm mb-1">
                        Ongoing Support
                      </h4>
                      <p className="font-montserrat text-sm opacity-90">
                        Comprehensive post-launch support and maintenance
                        services.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <p className="font-montserrat text-sm opacity-90">
                    Ready to get started? Fill out the form and we'll be in
                    touch within 24 hours to discuss your project requirements.
                  </p>
                </div>
              </div>
            </div>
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
