"use client";

import { motion } from "framer-motion";
import { Users, UserCheck, TrendingUp, Award } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayHCMPage() {
  const features = [
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Employee Lifecycle",
      description: "Employee lifecycle configuration (hire to retire)"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Data Governance",
      description: "Workforce data accuracy and governance"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "HR Business Processes",
      description: "Policy-driven HR business processes"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Talent Alignment",
      description: "Performance, compensation, and workforce planning alignment"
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
                <Users className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday HCM
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Enterprise Business Data helps organizations optimize their Workday Human Capital Management (HCM) suite to support people strategy and compliance.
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
            <h2 className="text-3xl font-bold text-white mb-6">Empower Your HR Teams</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                With EBD's guidance, HR teams gain confidence that Workday HCM supports people strategy and compliance. We deliver expertise across the entire HR technology landscape.
              </p>
              <p>
                From initial implementation to ongoing optimization, we ensure your HCM system enables better workforce decisions and streamlined HR operations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Expertise</h2>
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
              Optimize Your HCM Strategy
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's explore how we can enhance your Workday HCM implementation
            </p>
            <Link href="/contact">
              <Button>Talk to an Expert</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
