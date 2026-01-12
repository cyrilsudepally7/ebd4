"use client";

import { motion } from "framer-motion";
import { Workflow, Link2, Database, CheckCircle } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayIntegrationsPage() {
  const features = [
    {
      icon: <Link2 className="w-6 h-6" />,
      title: "System Connectivity",
      description: "Connect payroll systems, ERPs, CRM, and other platforms"
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Secure Data Flow",
      description: "Ensure data flows accurately and securely"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Error Prevention",
      description: "Avoid duplication, integration errors, and mismatches"
    },
    {
      icon: <Workflow className="w-6 h-6" />,
      title: "Data Orchestration",
      description: "Implement robust data orchestration and hand-offs"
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
                <Workflow className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday Integrations
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Enterprise Business Data delivers reliable Workday integrative solutions that ensure seamless connectivity between Workday and your broader enterprise ecosystem.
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
            <h2 className="text-3xl font-bold text-white mb-6">Unified Enterprise Systems</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                Our integration team uses proven patterns and governance to make your enterprise systems work as a unified whole. We ensure seamless connectivity that reduces errors and improves operational efficiency.
              </p>
              <p>
                From initial design to ongoing maintenance, we deliver integration solutions that stand the test of time and scale with your business needs.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Integration Capabilities</h2>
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
              Connect Your Enterprise Ecosystem
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's build integrations that make your systems work together seamlessly
            </p>
            <Link href="/contact">
              <Button>Discuss Your Integration Needs</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
