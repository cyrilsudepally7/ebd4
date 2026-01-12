"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import Button from "@/components/Button";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-accent-dark to-gray-900">
      {/* Hero Section */}
      <section className="section-padding pt-32 pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-block mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl">
                <MessageSquare className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Let's Discuss Your Workday Project
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Get in touch to learn how we can help you succeed with your enterprise Workday initiatives
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-8 md:p-12"
              >
                <form
                  action="https://formspree.io/f/mzddbgew"
                  method="POST"
                  className="space-y-6"
                >
                  {/* Honeypot field for spam protection */}
                  <input
                    type="text"
                    name="_gotcha"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Optional: Custom subject line */}
                  <input
                    type="hidden"
                    name="_subject"
                    value="New EBD Website Inquiry"
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white mb-2 text-sm font-medium">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-white mb-2 text-sm font-medium">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="john.doe@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-white mb-2 text-sm font-medium">
                        Company *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="Your Company"
                      />
                    </div>

                    <div>
                      <label htmlFor="title" className="block text-white mb-2 text-sm font-medium">
                        Title
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="e.g., CIO, HRIS Director"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white mb-2 text-sm font-medium">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors resize-none"
                      placeholder="Tell us about your Workday project..."
                    />
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                    <p className="text-white/70 text-sm">
                      <strong className="text-white">Privacy Notice:</strong> Do not submit sensitive information through this form. This is for initial contact only.
                    </p>
                  </div>

                  <div className="text-center">
                    <Button type="submit" className="px-8">
                      Send Message
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-6"
              >
                <h3 className="text-xl font-semibold mb-4 text-white">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white/70 text-sm">Email</p>
                      <p className="text-white">hr@enterprisebusinessdata.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-white/70 text-sm">Phone</p>
                      <p className="text-white">(901) 414-0320</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-6"
              >
                <h3 className="text-xl font-semibold mb-4 text-white">Our Locations</h3>
                <div className="space-y-6">
                  {/* Dallas/Texas Location */}
                  <div>
                    <div className="flex items-start gap-3 mb-3">
                      <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-white font-medium">Dallas, TX</p>
                        <p className="text-white/70 text-sm">8951 Cypress Waters Boulevard</p>
                        <p className="text-white/70 text-sm">Suite 160</p>
                        <p className="text-white/70 text-sm">Dallas, TX 75019</p>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-white/10">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.4916449282736!2d-96.90464892417!3d32.93166737362234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c27f3f3f3f3f3%3A0x1234567890abcdef!2s8951%20Cypress%20Waters%20Blvd%20%23160%2C%20Dallas%2C%20TX%2075019!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                        width="100%"
                        height="200"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="opacity-80"
                      ></iframe>
                    </div>
                  </div>

                  {/* Memphis/Tennessee Location */}
                  <div>
                    <div className="flex items-start gap-3 mb-3">
                      <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-white font-medium">Memphis, TN</p>
                        <p className="text-white/70 text-sm">5810 Shelby Oaks Drive</p>
                        <p className="text-white/70 text-sm">Suite B</p>
                        <p className="text-white/70 text-sm">Memphis, TN 38134</p>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden border border-white/10">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3254.123456789!2d-89.87654321!3d35.21234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887f9abcdef12345%3A0xabcdef1234567890!2s5810%20Shelby%20Oaks%20Dr%20%23B%2C%20Memphis%2C%20TN%2038134!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                        width="100%"
                        height="200"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="opacity-80"
                      ></iframe>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
