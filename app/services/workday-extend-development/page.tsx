"use client";

import { motion } from "framer-motion";
import { Code2, CheckCircle, Zap, Shield } from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function WorkdayExtendPage() {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Seamless Integration",
      description: "Integrates directly with the core Workday platform"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Process Automation",
      description: "Automate internal processes that off-the-shelf tools can't handle"
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Multi-Workflow Support",
      description: "Support HR, finance, and operational workflows"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Scalable & Secure",
      description: "Deliver scalable, secure Workday extensions"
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
                <Code2 className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Workday Extend Development
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Enterprise Business Data builds custom applications that extend your Workday system to fit unique business needs. We help clients design, develop, and maintain apps that seamlessly integrate with the core Workday platform.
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
            <h2 className="text-3xl font-bold text-white mb-6">What We Do</h2>
            <div className="space-y-4 text-white/80 text-lg leading-relaxed">
              <p>
                Our Extend development experts leverage best practices and modern tools to deliver scalable, secure Workday extensions that amplify your investment in Workday technology.
              </p>
              <p>
                We combine technical expertise with deep understanding of business processes to create solutions that improve productivity and adaptability across your organization.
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
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Key Capabilities</h2>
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
              Ready to Extend Your Workday Platform?
            </h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how custom Workday applications can solve your unique business challenges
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
