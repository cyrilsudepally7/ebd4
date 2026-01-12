"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Users, TrendingUp, Award, MapPin, Upload } from "lucide-react";
import Button from "@/components/Button";

export default function CareersPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    position: "",
    location: "",
    linkedin: "",
    portfolio: "",
    experience: "",
    availability: "",
    coverLetter: "",
    resume: null as File | null,
  });

  const benefits = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaborative Culture",
      description: "Work with industry experts and grow your career"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Career Growth",
      description: "Continuous learning and advancement opportunities"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Competitive Benefits",
      description: "Comprehensive compensation and benefits package"
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Meaningful Work",
      description: "Transform enterprise operations for global clients"
    }
  ];

  const positions = [
    "Workday Consultant",
    "Workday Developer",
    "Integration Specialist",
    "Project Manager",
    "Business Analyst",
    "Other"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", formData);
    // Handle form submission
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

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
                <Briefcase className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Join Our Team
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Help us transform enterprise Workday operations for leading organizations worldwide. Build your career with a team that values expertise, innovation, and client success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work at EBD */}
      <section className="section-padding py-16">
        <div className="container-custom max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Why Enterprise Business Data?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-6 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-white mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-white/70">{benefit.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Application Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-card p-8 md:p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Apply Now</h2>
            <p className="text-white/70 text-center mb-8">Fill out the application below and we'll be in touch soon</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="john.doe@example.com"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Position & Location */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Position Interested In *
                  </label>
                  <select
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 transition-colors"
                  >
                    <option value="" className="bg-accent-dark">Select a position</option>
                    {positions.map((pos) => (
                      <option key={pos} value={pos} className="bg-accent-dark">{pos}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="City, State"
                  />
                </div>
              </div>

              {/* Links */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="https://linkedin.com/in/johndoe"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Portfolio/Website
                  </label>
                  <input
                    type="url"
                    value={formData.portfolio}
                    onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              </div>

              {/* Experience & Availability */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Years of Experience *
                  </label>
                  <select
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 transition-colors"
                  >
                    <option value="" className="bg-accent-dark">Select experience</option>
                    <option value="0-2" className="bg-accent-dark">0-2 years</option>
                    <option value="3-5" className="bg-accent-dark">3-5 years</option>
                    <option value="6-10" className="bg-accent-dark">6-10 years</option>
                    <option value="10+" className="bg-accent-dark">10+ years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm font-medium">
                    Availability *
                  </label>
                  <select
                    required
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 transition-colors"
                  >
                    <option value="" className="bg-accent-dark">Select availability</option>
                    <option value="immediate" className="bg-accent-dark">Immediate</option>
                    <option value="2-weeks" className="bg-accent-dark">2 weeks</option>
                    <option value="1-month" className="bg-accent-dark">1 month</option>
                    <option value="flexible" className="bg-accent-dark">Flexible</option>
                  </select>
                </div>
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-white mb-2 text-sm font-medium">
                  Resume/CV *
                </label>
                <div className="relative">
                  <input
                    type="file"
                    required
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="resume-upload"
                  />
                  <label
                    htmlFor="resume-upload"
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white cursor-pointer hover:bg-white/15 transition-colors"
                  >
                    <Upload className="w-5 h-5" />
                    <span>{formData.resume ? formData.resume.name : "Upload Resume (PDF, DOC, DOCX)"}</span>
                  </label>
                </div>
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block text-white mb-2 text-sm font-medium">
                  Cover Letter *
                </label>
                <textarea
                  required
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors resize-none"
                  placeholder="Tell us why you're interested in joining Enterprise Business Data and what makes you a great fit for this position..."
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button type="submit" className="px-8">
                  Submit Application
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
