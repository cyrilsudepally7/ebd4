"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Users, CheckCircle, FileCheck, Clock, Target } from "lucide-react";
import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";
import Button from "@/components/Button";

export default function WhyEBDPage() {
  const differentiators = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "20+ Years of Experience",
      description:
        "We've been implementing enterprise systems since before Workday existed. That deep experience informs every decision we make and every recommendation we provide.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Former Workday Partners & Customers",
      description:
        "Our team includes people who have been Workday partners and customers. We understand the platform from every angle—vendor, consultant, and end user.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Deep Understanding of Enterprise Risk",
      description:
        "We know what keeps executives awake at night. Our approach is built around reducing risk, preventing failures, and protecting your organization's reputation.",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Proven Methodologies",
      description:
        "Our frameworks and processes are battle-tested across hundreds of implementations. We don't experiment with your system—we apply what we know works.",
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Audit-Ready Approach",
      description:
        "We build compliance and audit readiness into every implementation from day one. When audit season arrives, you'll be prepared, not scrambling.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Sustainable Operations",
      description:
        "We don't just deliver implementations—we build systems your team can maintain. Knowledge transfer and documentation are core to our approach.",
    },
  ];

  return (
    <>
      <section className="section-padding pt-32">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose Enterprise Business Data
            </h1>
            <p className="text-xl text-foreground-secondary">
              Experience, expertise, and a focus on reducing risk
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto mb-16">
            <Card>
              <div className="space-y-6 text-foreground-secondary">
                <p className="text-lg">
                  Workday implementations fail when organizations focus solely on configuration without addressing testing, documentation, and risk management. We take a different approach.
                </p>
                <p>
                  Our team brings deep expertise in implementation, testing, audit, and controls. This combination means we don't just deliver functional systems—we deliver systems that pass audits, scale with your organization, and provide long-term value.
                </p>
                <p>
                  We measure success not by go-live dates but by sustainable operations, user confidence, and audit readiness. Your system needs to work correctly not just on day one, but year after year.
                </p>
              </div>
            </Card>
          </div>

          <SectionHeader title="What Sets Us Apart" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <div className="text-accent mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-foreground-muted text-sm">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experience the Difference
            </h2>
            <p className="text-lg text-foreground-secondary mb-8">
              Let's discuss how our approach can reduce risk and ensure success for your Workday project.
            </p>
            <Link href="/contact">
              <Button>Schedule a Consultation</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
