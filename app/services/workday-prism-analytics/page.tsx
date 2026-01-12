"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Database, LineChart } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayPrismPage() {
  const features = [
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Integration",
      description: "Combine Workday data with external datasets"
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: "Custom Dashboards",
      description: "Build dashboards and reports that answer strategic questions"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Data-Driven Decisions",
      description: "Drive decisions with data instead of guesswork"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Comprehensive Insights",
      description: "Understand workforce trends, financial performance, and operational risks"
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
                <BarChart3 className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday Prism Analytics
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Prism Analytics helps organizations unlock the full power of their Workday data. With EBD's Prism Analytics services, you can combine data sources, build strategic dashboards, and drive informed decisions.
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
            <h2 className="text-3xl font-bold text-white mb-6">Transform Data Into Insights</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                We apply business intelligence best practices to translate data into insights that move your company forward. Our team helps you leverage Prism Analytics to its fullest potential.
              </p>
              <p>
                From data integration to dashboard creation, we ensure your analytics solution delivers actionable intelligence that supports strategic decision-making across your organization.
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
            <h2 className="text-3xl font-bold text-white mb-8 text-center">What You Can Do</h2>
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
              Unlock the Power of Your Data
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's explore how Prism Analytics can transform your decision-making
            </p>
            <Link href="/contact">
              <Button>Schedule a Demo</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
