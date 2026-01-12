"use client";

import Link from "next/link";
import Image from "next/image";
import { Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    Company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
    Services: [
      { name: "Workday Extend", href: "/services/workday-extend-development" },
      { name: "Workday AMS", href: "/services/workday-ams" },
      { name: "Prism Analytics", href: "/services/workday-prism-analytics" },
      { name: "Integrations", href: "/services/workday-integrations" },
      { name: "View All Services", href: "/services" },
    ],
    Resources: [
      { name: "Workday Financials", href: "/services/workday-financials" },
      { name: "Workday HCM", href: "/services/workday-hcm" },
      { name: "Reporting & Security", href: "/services/workday-reporting-security" },
      { name: "Workday Staffing", href: "/services/workday-staffing" },
    ],
  };

  return (
    <footer className="border-t border-border bg-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <Image
                src="/logo.png"
                alt="EBD Logo"
                width={36}
                height={36}
                className="w-9 h-9"
              />
              <span className="text-lg font-semibold">
                Enterprise Business Data
              </span>
            </Link>
            <p className="text-foreground-muted text-sm max-w-sm mb-4">
              Enterprise Business Data LLC has over 20 years of experience delivering IT Consulting Services an all-encompassing approach to Workday stability and enhancements.
            </p>
            <div className="space-y-2 text-sm text-foreground-muted mb-4">
              <div>Dallas, Texas</div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/company/enterprise-business-data/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground-muted hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-semibold text-foreground mb-4 text-sm">
                {category}
              </h3>
              <ul className="space-y-2">
                {items.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-foreground-muted hover:text-foreground transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="text-foreground-muted text-sm">
            © {currentYear} Enterprise Business Data. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <Link
              href="/privacy"
              className="text-foreground-muted hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-foreground-muted hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
