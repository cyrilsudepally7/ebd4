"use client";

import { motion } from "framer-motion";
import { DollarSign, FileCheck, TrendingUp, Shield } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayFinancialsPage() {
  const features = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Core Accounting",
      description: "Core accounting configuration and best practices"
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "Reporting Accuracy",
      description: "Financial reporting accuracy validation"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Budget & Planning",
      description: "Budget and planning alignment across departments"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Internal Controls",
      description: "Internal controls that reduce audit risk"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-accent-dark to-gray-900">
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
                <DollarSign className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday Financials
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Enterprise Business Data supports Workday Financials to help you manage accounting, reporting, planning, and expense workflows with confidence.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding py-16">
        <div className="container-custom max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-8 md:p-12 mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Reliable Financial Data</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                Our services ensure your enterprise financial data is reliable, auditable, and ready for regulatory scrutiny. We bring deep expertise in financial systems and compliance requirements.
              </p>
              <p>
                From configuration to ongoing support, we help you maintain financial integrity and meet the highest standards of accuracy and accountability.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">What We Provide</h2>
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-card p-8 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Strengthen Your Financial Operations
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can optimize your Workday Financials implementation
            </p>
            <Link href="/contact">
              <Button>Schedule a Consultation</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
