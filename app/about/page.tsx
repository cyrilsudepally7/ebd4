"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Shield, Users, Target, Award } from "lucide-react";
import Button from "@/components/Button";

export default function AboutPage() {
  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Risk-First Mindset",
      description: "We identify and mitigate risks before they become problems, protecting your investment and reputation."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Proven Experience",
      description: "Our methodologies are battle-tested across hundreds of implementations in complex enterprise environments."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Outcome Focused",
      description: "We measure success by sustainable operations, audit readiness, and user confidence—not just go-live dates."
    }
  ];

  const stats = [
    { value: "20+", label: "Years Experience" },
    { value: "50+", label: "Enterprise Clients" },
    { value: "100%", label: "Success Rate" },
    { value: "24/7", label: "Support Available" }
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
                <Building2 className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              About Enterprise Business Data
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Your trusted partner for enterprise Workday consulting
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="space-y-6 text-white/80 text-lg leading-relaxed">
              <p>
                Enterprise Business Data is a specialized Workday consulting firm focused on reducing risk and ensuring successful implementations for enterprise organizations.
              </p>
              <p>
                With over 20 years of enterprise systems experience, we understand what keeps executives and IT leaders awake at night. A failed implementation doesn't just mean technical problems—it means payroll errors, compliance violations, failed audits, and loss of stakeholder confidence.
              </p>
              <p>
                Our team includes former Workday partners and customers who have implemented, operated, and audited Workday systems across multiple industries. We bring that experience to every engagement, focusing on outcomes that matter: systems that work correctly, pass audits, and provide long-term value.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl"
                >
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
              Our Approach
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl mb-4 text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <Award className="w-10 h-10 text-white" />
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-white/80 text-lg leading-relaxed">
                To deliver enterprise Workday solutions that organizations can trust—systems that work correctly from day one, maintain data integrity, pass audits, and provide lasting value. We believe that successful Workday implementations require more than technical expertise; they demand a deep understanding of enterprise risk, compliance requirements, and operational excellence.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Let's Work Together
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Ready to discuss your Workday project? We're here to help you succeed.
            </p>
            <Link href="/contact">
              <Button>Get in Touch</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
