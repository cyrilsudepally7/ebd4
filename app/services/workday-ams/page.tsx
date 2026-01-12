"use client";

import { motion } from "framer-motion";
import { Headphones, Clock, Brain, Shield } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayAMSPage() {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Monitoring",
      description: "Monitor production systems around the clock"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Proactive Issue Detection",
      description: "Identify issues before they impact operations"
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: "Automated Tasks",
      description: "Automate routine administrative tasks"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Intelligent Prioritization",
      description: "Guide prioritization of fixes and updates"
    }
  ];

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
                <Headphones className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday AMS (AI-Powered Support)
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Enterprise Business Data's AI-enhanced Application Management Services (AMS) provide proactive, intelligent support to keep your Workday system operating at peak performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding py-16">
        <div className="container-custom max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-8 md:p-12 mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Our Approach</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                We combine human expertise with machine-assisted insights to deliver comprehensive application management services that reduce support costs, speed resolution times, and ensure continuity for business users.
              </p>
              <p>
                Our AI-powered approach enables us to anticipate issues, automate routine tasks, and provide intelligent recommendations that keep your Workday environment running smoothly.
              </p>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-6 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-white mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/70">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-card p-8 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Need Intelligent Workday Support?
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how our AI-powered AMS can optimize your Workday operations
            </p>
            <Link href="/contact">
              <Button>Get Started Today</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
