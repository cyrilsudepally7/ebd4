"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    { name: "Workday Extend Development", href: "/services/workday-extend-development" },
    { name: "Workday AMS (AI-Powered Support)", href: "/services/workday-ams" },
    { name: "Workday Prism Analytics", href: "/services/workday-prism-analytics" },
    { name: "Workday Integrations", href: "/services/workday-integrations" },
    { name: "Workday Financials", href: "/services/workday-financials" },
    { name: "Workday HCM", href: "/services/workday-hcm" },
    { name: "Workday Reporting & Security", href: "/services/workday-reporting-security" },
    { name: "Workday Staffing", href: "/services/workday-staffing" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar when at top
      if (currentScrollY < 10) {
        setIsVisible(true);
      }
      // Hide when scrolling down, show when scrolling up
      else if (currentScrollY > lastScrollY) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      
      setLastScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Careers", href: "/careers" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/logo.png"
              alt="Enterprise Business Data"
              width={36}
              height={36}
              className="w-9 h-9"
            />
            <span className="text-lg font-semibold text-white">
              Enterprise Business Data
            </span>
          </Link>

          {/* Desktop Navigation - Center Glassy Pill */}
          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-1 bg-accent-dark/80 backdrop-blur-lg border border-accent/30 rounded-full px-6 py-2 shadow-lg">
              {navLinks.map((link) => (
                <div 
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
                  onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="px-4 py-2 text-white/70 hover:text-white transition-colors text-sm font-medium rounded-full hover:bg-white/10 flex items-center gap-1"
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {/* Services Dropdown */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {isServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-72 bg-accent-dark/95 backdrop-blur-lg border border-accent/30 rounded-lg shadow-xl overflow-hidden"
                        >
                          <div className="py-2">
                            {services.map((service, index) => (
                              <Link
                                key={index}
                                href={service.href}
                                className="block px-4 py-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm"
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button - Right */}
          <div className="hidden lg:block">
            <Link href="/contact">
              <button className="bg-white hover:bg-white/90 text-foreground px-6 py-3 rounded-lg font-medium transition-all duration-200">
                Talk To Us
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-accent-dark/95 backdrop-blur-lg border border-accent/30 rounded-lg mt-2 mx-4"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-white/80 hover:text-white transition-colors font-medium"
                    onClick={() => !link.hasDropdown && setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 mt-2 space-y-2">
                      {services.map((service, index) => (
                        <Link
                          key={index}
                          href={service.href}
                          className="block text-white/70 hover:text-white transition-colors text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full bg-white hover:bg-white/90 text-foreground px-6 py-3 rounded-lg font-medium transition-all duration-200">
                  Talk To Us
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
