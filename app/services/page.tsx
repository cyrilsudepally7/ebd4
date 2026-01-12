"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Headphones, 
  BarChart3, 
  Workflow, 
  DollarSign, 
  Users, 
  Shield, 
  UserCheck 
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/Button";

export default function ServicesPage() {
  const services = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Workday Extend Development",
      description: "Workday Extend allows businesses to go beyond standard configurations. We leverage this capability to build apps that address your specific challenges while maintaining the security and scalability of the Workday platform.",
      href: "/services/workday-extend-development"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Workday AMS (AI-Powered Support)",
      description: "With AssistNow's AMS for Workday, you gain a trusted partner to handle updates, configurations, and user support, so you can focus on strategic goals. Regular system health checks and performance optimization.",
      href: "/services/workday-ams"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Workday Prism Analytics",
      description: "With Prism Analytics, we help you harness the power of external data combined with Workday insights. Our analytics solutions provide deeper visibility into your operations and enable smarter decision-making. Data integration and preparation from external sources. Advanced dashboards for real-time business intelligence. Predictive analytics to forecast trends and drive proactive strategies.",
      href: "/services/workday-prism-analytics"
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: "Workday Integrations",
      description: "Integrations are the backbone of an efficient Workday ecosystem. Our team ensures your Workday instance communicates seamlessly with third-party systems, reducing data silos and improving efficiency. API-based integrations with platforms like Salesforce, Snowflake, and ServiceNow. Enterprise-grade middleware solutions for complex systems. Real-time data synchronization for accurate and actionable insights.",
      href: "/services/workday-integrations"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Workday Financials",
      description: "Transform financial operations with real-time insights and streamlined processes. Automated workflows for expense and asset management. Advanced financial reporting and compliance monitoring. Integration with ERP and CRM systems for end-to-end visibility.",
      href: "/services/workday-financials"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Workday HCM",
      description: "Optimize the employee lifecycle with Workday's intuitive HR solutions. Core HR processes: onboarding, performance, and talent management. Workforce planning and analytics for data-driven HR decisions. Tailored employee experiences through self-service portals.",
      href: "/services/workday-hcm"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Workday Reporting & Security",
      description: "We specialize in creating detailed, actionable reports and ensuring your Workday environment is secure and compliant. Custom reports tailored to your business needs. Role-based access control for enhanced security. Compliance with industry standards like SOC 2, GDPR, and HIPAA.",
      href: "/services/workday-reporting-security"
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Workday Staffing",
      description: "Access top-tier Workday talent for your projects. Our staffing solutions connect you with certified Workday professionals who bring deep expertise across all modules. Whether you need temporary support, project-based consultants, or long-term placements, we provide skilled resources to meet your specific needs.",
      href: "/services/workday-staffing"
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-accent-dark to-gray-900">
      {/* Hero Section */}
      <section className="section-padding pt-32">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Our <span className="text-white/90">Services</span>
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Comprehensive Workday solutions designed to transform your enterprise operations
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={service.href}>
                  <div className="h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer">
                    <div className="text-white mb-4">{service.icon}</div>
                    <h3 className="text-xl font-semibold mb-3 text-white">
                      {service.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Workday Experience?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Let's discuss how our expertise can help you achieve your business goals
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
