"use client";

import { motion } from "framer-motion";
import { UserCheck, Users, TrendingUp, Shield } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayStaffingPage() {
  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Workforce Visibility",
      description: "Workforce visibility and compliance"
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Streamlined Onboarding",
      description: "Streamlined contractor onboarding and offboarding"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Headcount Tracking",
      description: "Efficient tracking and forecasting of contingent headcount"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Risk Reduction",
      description: "Policies that reduce risk and increase operational agility"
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
                <UserCheck className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday Staffing
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Enterprise Business Data assists with contingent workforce solutions and staffing effectiveness using Workday to help you manage flexible labor models while maintaining control and compliance.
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
            <h2 className="text-3xl font-bold text-white mb-6">Flexible Workforce Management</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                Our staffing services help you manage flexible labor models while maintaining control and compliance. We provide expertise in contingent workforce management, contractor lifecycle, and compliance frameworks.
              </p>
              <p>
                From policy development to system configuration, we ensure your staffing operations run smoothly while minimizing risk and maximizing operational agility.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">What We Support</h2>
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
              Optimize Your Contingent Workforce
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can improve your staffing operations
            </p>
            <Link href="/contact">
              <Button>Contact Us Today</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
