"use client";

import { motion } from "framer-motion";
import { Shield, FileText, Lock, CheckCircle } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayReportingSecurityPage() {
  const features = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Meaningful Reports",
      description: "Build meaningful reports that answer real business questions"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Security Frameworks",
      description: "Implement security frameworks that balance access and protection"
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Role-Based Security",
      description: "Set up role-based security guards and audit trails"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Compliance Assurance",
      description: "Ensure compliance with internal and external requirements"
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
                <Shield className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday Reporting & Security
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Accurate reporting and secure access are foundational to enterprise Workday success. Enterprise Business Data ensures your reporting delivers insight while access controls protect sensitive data.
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
            <h2 className="text-3xl font-bold text-white mb-6">Security & Insight</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                We make sure your reporting delivers insight while access controls protect sensitive data. Our approach balances usability with security, ensuring users have the access they need while maintaining compliance.
              </p>
              <p>
                From custom report development to comprehensive security audits, we help you build a robust framework that meets both business and compliance needs.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Services</h2>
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
              Secure Your Workday Environment
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can enhance your reporting and security posture
            </p>
            <Link href="/contact">
              <Button>Get Expert Guidance</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
