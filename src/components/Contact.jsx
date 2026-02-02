import { useState } from "react";
import {
  Bot,
  Send,
  ArrowRight,
  Sparkles,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Github,
  Facebook,
} from "lucide-react";

export function ContactSection() {
  const [step, setStep] = useState("problem");
  const [formData, setFormData] = useState({
    problem: "",
    name: "",
    email: "",
    company: "",
  });

  const problems = [
    "Manual reconciliation is taking too long",
    "Too many transaction errors",
    "Slow account onboarding",
    "Compliance reporting challenges",
    "Need real-time visibility",
    "Other",
  ];

  const handleProblemSelect = (problem) => {
    setFormData((prev) => ({ ...prev, problem }));
    setStep("info");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep("complete");
  };

  return (
    <section
      className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden"
      id="contact"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full border border-gray-800">
              <Mail className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">
                Get Started
              </span>
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight lg:text-4xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Transform Your
              <span className="block text-white">Deposit Management</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-400">
              Tell us what challenge you're facing, and we'll show you how to
              solve it with Deposits.bot.
            </p>
          </div>

          {/* Contact Card */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
              {/* Progress Indicator */}
              <div className="flex border-b border-gray-800">
                {["problem", "info", "complete"].map((s, i) => (
                  <div
                    key={s}
                    className={`flex-1 py-4 text-center text-sm font-medium transition-all duration-300 ${
                      step === s
                        ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-400 border-b-2 border-blue-500"
                        : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${
                          step === s
                            ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                            : "bg-gray-800 text-gray-500"
                        }`}
                      >
                        {i + 1}
                      </div>
                      <span className="hidden sm:inline">
                        {s === "problem"
                          ? "Your Challenge"
                          : s === "info"
                          ? "Your Info"
                          : "Complete"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 md:p-8">
                {/* Step 1: Problem Selection */}
                {step === "problem" && (
                  <div className="animate-fade-in">
                    <div className="mb-8 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30">
                        <Bot className="h-6 w-6 text-blue-400" />
                      </div>
                      <div className="rounded-2xl rounded-tl-md bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-800 px-5 py-4">
                        <p className="text-gray-200">
                          <span className="font-semibold text-blue-400">
                            Hey there!
                          </span>{" "}
                          What's the biggest deposit management challenge you're
                          facing right now?
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {problems.map((problem) => (
                        <button
                          key={problem}
                          onClick={() => handleProblemSelect(problem)}
                          className="group/card flex items-center justify-between rounded-xl p-4 text-left transition-all duration-300 bg-gradient-to-r from-gray-900/50 to-gray-800/30 border border-gray-800 hover:border-blue-500/50 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 hover:shadow-lg hover:shadow-blue-500/10"
                        >
                          <span className="text-gray-200 group-hover/card:text-white">
                            {problem}
                          </span>
                          <ArrowRight className="h-4 w-4 text-gray-500 group-hover/card:text-blue-400 group-hover/card:translate-x-1 transition-transform" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Contact Information */}
                {step === "info" && (
                  <div className="animate-fade-in">
                    <div className="mb-8 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30">
                        <Bot className="h-6 w-6 text-blue-400" />
                      </div>
                      <div className="rounded-2xl rounded-tl-md bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-800 px-5 py-4">
                        <p className="text-gray-200">
                          Perfect!{" "}
                          <span className="font-semibold text-emerald-400">
                            "{formData.problem}"
                          </span>{" "}
                          is something we solve every day.
                          <br />
                          <span className="text-blue-400">
                            Let me connect you with our experts.
                          </span>{" "}
                          Just a few details:
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-400">
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="John Smith"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-800 bg-gray-900/50 px-4 py-3.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-400">
                          Work Email
                        </label>
                        <input
                          type="email"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-800 bg-gray-900/50 px-4 py-3.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-400">
                          Company / Institution
                        </label>
                        <input
                          type="text"
                          placeholder="Your company name"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              company: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-800 bg-gray-900/50 px-4 py-3.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="group w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 font-semibold text-white transition-all duration-300 hover:from-blue-500 hover:to-purple-500 hover:shadow-2xl hover:shadow-blue-500/25"
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          Get Your Custom Demo
                        </div>
                      </button>
                    </form>
                  </div>
                )}

                {/* Step 3: Success */}
                {step === "complete" && (
                  <div className="animate-fade-in py-10 text-center">
                    <div className="relative mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500/20 to-green-500/20">
                      <CheckCircle className="h-10 w-10 text-emerald-400" />
                      <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30"></div>
                    </div>
                    <h3 className="mb-3 text-2xl font-bold text-white">
                      Thank You! 🎉
                    </h3>
                    <p className="mb-6 text-lg text-gray-400">
                      Your demo request has been submitted successfully.
                    </p>
                    <div className="mx-auto max-w-md rounded-xl bg-gradient-to-r from-gray-900/50 to-gray-800/30 border border-gray-800 p-5">
                      <div className="flex items-center justify-center gap-3 mb-3">
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <p className="text-sm font-medium text-emerald-400">
                          What happens next?
                        </p>
                      </div>
                      <ul className="space-y-2 text-left">
                        <li className="flex items-start gap-3 text-sm text-gray-300">
                          <CheckCircle className="mt-0.5 h-4 w-4 text-emerald-400 flex-shrink-0" />
                          Our specialist will contact you within 24 hours
                        </li>
                        <li className="flex items-start gap-3 text-sm text-gray-300">
                          <CheckCircle className="mt-0.5 h-4 w-4 text-emerald-400 flex-shrink-0" />
                          We'll prepare a personalized demo for your needs
                        </li>
                        <li className="flex items-start gap-3 text-sm text-gray-300">
                          <CheckCircle className="mt-0.5 h-4 w-4 text-emerald-400 flex-shrink-0" />
                          You'll receive a custom ROI analysis
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-950 to-black border-t border-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12">
          <div className="grid gap-8 lg:grid-cols-4">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30">
                  <Bot className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Deposits.Bot</h3>
                  <p className="text-sm text-gray-400">
                    AI-Powered Deposit Management
                  </p>
                </div>
              </div>
              <p className="mb-6 max-w-md text-gray-400">
                Transforming financial operations with intelligent automation,
                real-time insights, and AI-driven solutions for modern
                institutions.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="rounded-lg border border-gray-800 bg-gray-900/50 p-2.5 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-lg border border-gray-800 bg-gray-900/50 p-2.5 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-lg border border-gray-800 bg-gray-900/50 p-2.5 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="rounded-lg border border-gray-800 bg-gray-900/50 p-2.5 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="mb-4 text-lg font-semibold text-white">Product</h4>
              <ul className="space-y-3">
                {[
                  "Features",
                  "Pricing",
                  "API Docs",
                  "Integrations",
                  "Security",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-white">Company</h4>
              <ul className="space-y-3">
                {["About", "Careers", "Blog", "Press", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-blue-400 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="mb-4 text-lg font-semibold text-white">
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-blue-400" />
                  <span className="text-gray-400">hello@depositflow.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-blue-400" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-blue-400" />
                  <span className="text-gray-400">San Francisco, CA</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-900"></div>

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-4 md:mb-0">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} Deposits.bot. All rights reserved.
              </p>
            </div>
            <div className="flex flex-wrap gap-6">
              {[
                "Privacy Policy",
                "Terms of Service",
                "Cookie Policy",
                "GDPR",
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Compliance Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <div className="rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2 text-xs text-gray-400">
              SOC 2 Type II Certified
            </div>
            <div className="rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2 text-xs text-gray-400">
              PCI DSS Compliant
            </div>
            <div className="rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2 text-xs text-gray-400">
              GDPR Ready
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Animation styles
const styles = `
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }
`;

// Add styles to document
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}
