"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "@/components/Button";

export default function Home() {
  const words = ["Workday", "ServiceNow", "AI", "Digital Transformation", "Data"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    
    if (isWaiting) {
      const waitTimeout = setTimeout(() => {
        setIsWaiting(false);
        setIsDeleting(true);
      }, 2000); // Wait 2 seconds before deleting
      return () => clearTimeout(waitTimeout);
    }

    if (!isDeleting && displayText !== currentWord) {
      // Typing
      const typingTimeout = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }, 100);
      return () => clearTimeout(typingTimeout);
    } else if (!isDeleting && displayText === currentWord) {
      // Finished typing, wait before deleting
      setIsWaiting(true);
    } else if (isDeleting && displayText !== "") {
      // Deleting
      const deletingTimeout = setTimeout(() => {
        setDisplayText(displayText.slice(0, -1));
      }, 50);
      return () => clearTimeout(deletingTimeout);
    } else if (isDeleting && displayText === "") {
      // Finished deleting, move to next word
      setIsDeleting(false);
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }
  }, [displayText, isDeleting, isWaiting, currentWordIndex, words]);

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-accent-dark to-gray-900 py-20">
        {/* Large Logo Background - Truly Centered */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none z-0">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.05, 1],
            }}
            transition={{
              rotate: {
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              },
              scale: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <img
              src="/logo.png"
              alt="Background Logo"
              className="w-[600px] h-[600px] object-contain"
            />
          </motion.div>
        </div>

        {/* Animated Background Blobs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 150, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            x: [0, -150, 0],
            y: [0, 150, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-accent/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -80, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-[550px] h-[550px] bg-accent-light/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -120, 0],
            y: [0, 120, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl"
        />
        
        <div className="container-custom relative z-10 flex-1 flex flex-col justify-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Typing Animation Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight min-h-[4rem] text-white"
            >
              {displayText}
              <span className="animate-pulse">|</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Enterprise Business Data LLC has over 20 years of experience delivering Workday, Service Now, AI, & Data services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Link href="/contact">
                <Button>Talk To Us Today</Button>
              </Link>
              <Link href="/services">
                <button className="border-2 border-white text-white hover:bg-white/10 px-6 py-3 rounded-lg font-medium transition-all duration-200">
                  Explore Our Services
                </button>
              </Link>
            </motion.div>

            {/* EBD Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12 mb-16"
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">20+</div>
                <div className="text-sm text-white/80">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">50+</div>
                <div className="text-sm text-white/80">Enterprise Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">100%</div>
                <div className="text-sm text-white/80">Success Rate</div>
              </div>
            </motion.div>

            {/* Trusted Partners - Integrated - WIDER */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
              className="mt-12 -mx-4 md:-mx-8 lg:-mx-16"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                Trusted Partners
              </h2>

              {/* Logo Carousel - Extended Width */}
              <div className="relative overflow-hidden w-full">
                <motion.div
                  animate={{
                    x: [0, -3200],
                  }}
                  transition={{
                    x: {
                      repeat: Infinity,
                      repeatType: "loop",
                      duration: 42,
                      ease: "linear",
                    },
                  }}
                  className="flex gap-16 items-center"
                >
                  {/* First set of logos */}
                  <img src="/partners/rit-new.png" alt="Rochester Institute of Technology" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/att.png" alt="AT&T" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/dave-busters.svg" alt="Dave & Buster's" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/johns-hopkins.png" alt="Johns Hopkins University" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/verizon.png" alt="Verizon" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/nokia.svg" alt="Nokia" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/bgsf.png" alt="BGSF" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/inspyr.png" alt="Inspyr Solutions" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/kforce.png" alt="Kforce" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/planet-group.png" alt="The Planet Group" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/okorio.svg" alt="Okorio" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/cigna.png" alt="Cigna Healthcare" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/optomi.webp" alt="Optomi" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/capital-one.png" alt="Capital One" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/infosys.png" alt="Infosys" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/regeneron.png" alt="Regeneron" className="h-16 w-auto object-contain opacity-90" />
                  
                  {/* Duplicate set for seamless loop */}
                  <img src="/partners/rit-new.png" alt="Rochester Institute of Technology" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/att.png" alt="AT&T" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/dave-busters.svg" alt="Dave & Buster's" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/johns-hopkins.png" alt="Johns Hopkins University" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/verizon.png" alt="Verizon" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/nokia.svg" alt="Nokia" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/bgsf.png" alt="BGSF" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/inspyr.png" alt="Inspyr Solutions" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/kforce.png" alt="Kforce" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/planet-group.png" alt="The Planet Group" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/okorio.svg" alt="Okorio" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/cigna.png" alt="Cigna Healthcare" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/optomi.webp" alt="Optomi" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/capital-one.png" alt="Capital One" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/infosys.png" alt="Infosys" className="h-16 w-auto object-contain opacity-90" />
                  <img src="/partners/regeneron.png" alt="Regeneron" className="h-16 w-auto object-contain opacity-90" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Department Solutions Section */}
      <section className="section-padding bg-gradient-to-b from-accent-dark to-accent">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Move your business forever forward.
            </h2>
            <p className="text-lg text-white/90 max-w-3xl mx-auto">
              Learn how one unified platform empowers your entire organization to work more effectively.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* HR Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group relative h-[400px] rounded-card overflow-hidden cursor-pointer"
            >
              <img
                src="/departments/hr.jpg"
                alt="HR"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all">
                    <span className="text-xl">+</span>
                  </button>
                </div>
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-3">HR</h3>
                  <p className="text-white/90 text-sm mb-4">
                    Elevate the potential of your people and boost productivity across your organization with human-AI collaboration.
                  </p>
                  <div className="space-y-2 text-sm">
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Human Capital Management →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Employee Experience →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Payroll →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Finance Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative h-[400px] rounded-card overflow-hidden cursor-pointer"
            >
              <img
                src="/departments/finance.jpg"
                alt="Finance"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all">
                    <span className="text-xl">+</span>
                  </button>
                </div>
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-3">Finance</h3>
                  <p className="text-white/90 text-sm mb-4">
                    Streamline financial operations and gain real-time insights for better decision-making and compliance.
                  </p>
                  <div className="space-y-2 text-sm">
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Financial Management →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Audit & Compliance →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Analytics & Reporting →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* IT Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group relative h-[400px] rounded-card overflow-hidden cursor-pointer"
            >
              <img
                src="/departments/it.jpg"
                alt="IT"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all">
                    <span className="text-xl">+</span>
                  </button>
                </div>
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-3">IT</h3>
                  <p className="text-white/90 text-sm mb-4">
                    Optimize your technology infrastructure and ensure seamless integration across all business systems.
                  </p>
                  <div className="space-y-2 text-sm">
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      System Implementation →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Testing & Validation →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Managed Services →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Operations Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group relative h-[400px] rounded-card overflow-hidden cursor-pointer"
            >
              <img
                src="/departments/operations.jpg"
                alt="Operations"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all">
                    <span className="text-xl">+</span>
                  </button>
                </div>
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-3">Operations</h3>
                  <p className="text-white/90 text-sm mb-4">
                    Enhance operational efficiency and maintain business continuity with comprehensive support and optimization.
                  </p>
                  <div className="space-y-2 text-sm">
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Process Optimization →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Ongoing Support →
                    </Link>
                    <Link href="/services" className="block text-white/90 hover:text-white transition-colors">
                      Risk Management →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-gradient-to-br from-accent to-accent-dark">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Don't Let Your Workday Implementation Become a Risk
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Talk to our team about how we can help you deliver a Workday system that works correctly, passes audits, and provides long-term value.
            </p>
            <Link href="/contact">
              <button className="bg-white hover:bg-white/90 text-accent px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:shadow-lg">
                Schedule a Consultation
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
