"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, GraduationCap, Heart, Landmark } from "lucide-react";
import Card from "@/components/Card";
import SectionHeader from "@/components/SectionHeader";
import Button from "@/components/Button";

export default function IndustriesPage() {
  const industries = [
    {
      id: "enterprise",
      icon: <Building2 className="w-10 h-10" />,
      name: "Enterprise Organizations",
      challenges: [
        "Complex multi-entity structures",
        "Global operations and compliance",
        "Change management at scale",
        "Integration with existing systems",
      ],
      solutions: [
        "Scalable implementation frameworks",
        "Multi-entity configuration strategies",
        "Phased rollout planning",
        "Enterprise integration patterns",
      ],
    },
    {
      id: "education",
      icon: <GraduationCap className="w-10 h-10" />,
      name: "Higher Education",
      challenges: [
        "Academic calendar complexity",
        "Student worker management",
        "Grant and sponsored research accounting",
        "Faculty appointment patterns",
      ],
      solutions: [
        "Multi-calendar configuration",
        "Student employment tracking",
        "Worktag strategies for grants",
        "Tenure and promotion workflows",
      ],
    },
    {
      id: "healthcare",
      icon: <Heart className="w-10 h-10" />,
      name: "Healthcare",
      challenges: [
        "Complex union environments",
        "Multiple regulatory requirements",
        "Shift scheduling and staffing",
        "Credentialing and compliance tracking",
      ],
      solutions: [
        "Union contract configuration",
        "Audit-ready documentation",
        "Time tracking for shift workers",
        "Compliance reporting frameworks",
      ],
    },
    {
      id: "financial",
      icon: <Building2 className="w-10 h-10" />,
      name: "Financial Services",
      challenges: [
        "SOX compliance requirements",
        "Regulatory examinations",
        "Strict segregation of duties",
        "Audit documentation needs",
      ],
      solutions: [
        "SOX-compliant security models",
        "Examination-ready documentation",
        "Comprehensive access reviews",
        "Control testing frameworks",
      ],
    },
    {
      id: "public",
      icon: <Landmark className="w-10 h-10" />,
      name: "Public Sector",
      challenges: [
        "Government procurement requirements",
        "Budget and appropriation tracking",
        "Public accountability standards",
        "Complex approval workflows",
      ],
      solutions: [
        "Procurement compliance configuration",
        "Fund and grant accounting",
        "Transparency and reporting tools",
        "Multi-level approval processes",
      ],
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
              Industries We Serve
            </h1>
            <p className="text-xl text-foreground-secondary">
              Specialized expertise for complex, regulated environments
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-custom">
          <div className="space-y-12">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.id}
                id={industry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div>
                      <div className="text-accent mb-4">{industry.icon}</div>
                      <h2 className="text-2xl font-bold mb-4">{industry.name}</h2>
                    </div>

                    <div>
                      <h3 className="font-semibold text-accent mb-3">Common Challenges:</h3>
                      <ul className="space-y-2 text-foreground-muted text-sm">
                        {industry.challenges.map((challenge) => (
                          <li key={challenge}>• {challenge}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-accent mb-3">Our Solutions:</h3>
                      <ul className="space-y-2 text-foreground-muted text-sm">
                        {industry.solutions.map((solution) => (
                          <li key={solution}>• {solution}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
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
              Let's Discuss Your Industry Needs
            </h2>
            <p className="text-lg text-foreground-secondary mb-8">
              Every industry has unique requirements. We bring experience that understands your specific challenges.
            </p>
            <Link href="/contact">
              <Button>Talk to an Expert</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
