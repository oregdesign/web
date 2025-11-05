import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Code,
  Users,
  Award,
  Target,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Lead Developer",
      experience: "8+ years",
      specialties: ["OpenCart 4.x", "Custom Extensions", "Performance"],
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "Sarah Chen",
      role: "Frontend Specialist",
      experience: "6+ years",
      specialties: ["Theme Development", "UI/UX", "Mobile Optimization"],
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "Mike Rodriguez",
      role: "Backend Engineer",
      experience: "7+ years",
      specialties: ["API Integration", "Database Design", "Security"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    },
  ];

  const stats = [
    { number: "200+", label: "Projects Completed" },
    { number: "50+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" },
  ];

  const values = [
    {
      icon: Target,
      title: "Quality First",
      description:
        "We never compromise on quality and always deliver exceptional results.",
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description:
        "We respect deadlines and deliver projects on schedule, every time.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "Your success is our success. We're committed to your business growth.",
    },
    {
      icon: Award,
      title: "Expertise",
      description: "Deep knowledge of OpenCart and e-commerce best practices.",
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
                className="font-montserrat font-semibold text-sm text-black dark:text-white relative"
              >
                About
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black dark:bg-white"></span>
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
                  className="block font-montserrat font-semibold text-2xl text-[#666666] dark:text-white/80 hover:text-black dark:hover:text-white transition-colors duration-200"
                >
                  Portfolio
                </a>
                <a
                  href="/about"
                  className="block font-montserrat font-semibold text-2xl text-black dark:text-white"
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Breadcrumb */}
              <div className="font-montserrat text-sm text-[#8B8B8B] dark:text-white/80">
                <a
                  href="/"
                  className="hover:text-[#2596be] transition-colors duration-200"
                >
                  Home
                </a>
                <span className="mx-2">/</span>
                <span>About</span>
              </div>

              {/* Eyebrow */}
              <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase">
                — ABOUT US
              </div>

              {/* Main Heading */}
              <h1 className="font-montserrat font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.9] text-black dark:text-white">
                OpenCart
                <br />
                Experts.
              </h1>

              {/* Support Copy */}
              <div className="space-y-4">
                <p className="font-montserrat text-lg text-[#222222] dark:text-white leading-relaxed">
                  We are a dedicated team of OpenCart specialists with over 5
                  years of experience building exceptional e-commerce solutions
                  for businesses worldwide.
                </p>
                <p className="font-montserrat text-lg text-[#222222] dark:text-white leading-relaxed">
                  Our passion for clean code, innovative solutions, and client
                  success drives everything we do.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex items-center space-x-4">
                <button className="bg-[#2596be] hover:bg-[#1e7a9a] text-white font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
                  Work With Us
                </button>
                <a
                  href="/portfolio"
                  className="inline-flex items-center font-montserrat font-semibold text-sm text-[#2596be] hover:text-[#1e7a9a] transition-colors duration-200"
                >
                  View Our Work
                  <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>

            {/* Right Column - Stats */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-montserrat font-bold text-3xl lg:text-4xl text-[#2596be] mb-2">
                    {stat.number}
                  </div>
                  <div className="font-montserrat text-sm text-[#666666] dark:text-white/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-[#FAFAFA] dark:bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-4">
              — OUR VALUES
            </div>
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-black dark:text-white mb-6">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#242424] p-8 rounded-xl text-center hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-16 h-16 bg-[#2596be]/10 dark:bg-[#2596be]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon size={32} className="text-[#2596be]" />
                </div>
                <h3 className="font-montserrat font-bold text-lg text-black dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="font-montserrat text-[#666666] dark:text-white/80 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="font-montserrat font-semibold text-xs tracking-[0.2em] text-[#8B8B8B] dark:text-white/80 uppercase mb-4">
              — MEET THE TEAM
            </div>
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-black dark:text-white mb-6">
              Expert Professionals
            </h2>
            <p className="font-montserrat text-lg text-[#666666] dark:text-white/80 max-w-[600px] mx-auto">
              Our talented team brings together years of OpenCart expertise and
              e-commerce industry knowledge.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-[#2596be] rounded-full flex items-center justify-center">
                      <CheckCircle size={16} className="text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="font-montserrat font-bold text-lg text-black dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="font-montserrat text-[#2596be] text-sm font-semibold mb-2">
                  {member.role}
                </p>
                <p className="font-montserrat text-[#666666] dark:text-white/80 text-sm mb-4">
                  {member.experience}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.specialties.map((specialty, specIndex) => (
                    <span
                      key={specIndex}
                      className="bg-[#F5F5F5] dark:bg-[#2A2A2A] text-[#666666] dark:text-white/80 font-montserrat text-xs px-3 py-1 rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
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
            Ready to Work Together?
          </h2>
          <p className="font-montserrat text-lg text-white/90 mb-8 max-w-[600px] mx-auto">
            Let's discuss your OpenCart project and create something amazing
            together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white hover:bg-gray-100 text-[#2596be] font-montserrat font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200">
              Start Your Project
            </button>
            <a
              href="/contact"
              className="inline-flex items-center font-montserrat font-semibold text-sm text-white hover:text-white/80 transition-colors duration-200"
            >
              Get In Touch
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
