import { useState } from "react";
import {
  UserPlus,
  Shield,
  ArrowRightLeft,
  Percent,
  FileCheck,
  ChevronRight,
  Sparkles,
  Zap,
  Target,
  CheckCircle,
  Clock,
  TrendingUp,
  ExternalLink,
  Layers,
  Workflow,
} from "lucide-react";

const lifecycleSteps = [
  {
    id: "onboarding",
    title: "Account Onboarding",
    icon: <UserPlus className="h-6 w-6" />,
    description:
      "Streamlined digital account opening with automated identity verification and KYC/AML compliance.",
    details: [
      "Digital ID verification in 90 seconds",
      "Automated document extraction",
      "Real-time risk scoring",
      "Instant account provisioning",
    ],
    stats: [
      { label: "Avg. Onboarding Time", value: "3.5 min", trend: "+85%" },
      { label: "Automation Rate", value: "94%", trend: "+12%" },
    ],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-900/20 to-cyan-900/10",
  },
  {
    id: "compliance",
    title: "Compliance Checks",
    icon: <Shield className="h-6 w-6" />,
    description:
      "Continuous compliance monitoring with automated regulatory reporting and audit trails.",
    details: [
      "BSA/AML transaction monitoring",
      "OFAC sanctions screening",
      "Automated CTR/SAR filing",
      "Immutable audit logs",
    ],
    stats: [
      { label: "Compliance Score", value: "99.9%", trend: "+0.5%" },
      { label: "False Positives", value: "-73%", trend: "-15%" },
    ],
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-gradient-to-br from-emerald-900/20 to-green-900/10",
  },
  {
    id: "processing",
    title: "Transaction Processing",
    icon: <ArrowRightLeft className="h-6 w-6" />,
    description:
      "Real-time deposit and withdrawal processing with instant balance updates.",
    details: [
      "Sub-second transaction routing",
      "Multi-channel deposit support",
      "Real-time fraud detection",
      "Automatic holds management",
    ],
    stats: [
      { label: "Processing Speed", value: "<100ms", trend: "+40%" },
      { label: "Daily Volume", value: "$2.8B+", trend: "+25%" },
    ],
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-gradient-to-br from-purple-900/20 to-violet-900/10",
  },
  {
    id: "interest",
    title: "Interest Calculation",
    icon: <Percent className="h-6 w-6" />,
    description:
      "Precise daily accrual with support for tiered rates, promotions, and complex products.",
    details: [
      "8-decimal precision accrual",
      "Tiered rate automation",
      "Promotional rate management",
      "Multi-currency support",
    ],
    stats: [
      { label: "Calculation Accuracy", value: "100%", trend: "+0.1%" },
      { label: "Rate Tiers Supported", value: "Unlimited", trend: "+∞" },
    ],
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-amber-900/20 to-orange-900/10",
  },
  {
    id: "reconciliation",
    title: "Daily Reconciliation",
    icon: <FileCheck className="h-6 w-6" />,
    description:
      "Automated end-of-day reconciliation with intelligent exception handling.",
    details: [
      "Automated 3-way matching",
      "AI-powered exception resolution",
      "Real-time variance detection",
      "Regulatory report generation",
    ],
    stats: [
      { label: "Match Rate", value: "99.7%", trend: "+2.3%" },
      { label: "Time Savings", value: "4.5 hrs/day", trend: "+180%" },
    ],
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-rose-900/20 to-pink-900/10",
  },
];

export function LifecycleVisualizer({ onStepSelect }) {
  const [activeStep, setActiveStep] = useState("onboarding");
  const [hoveredStep, setHoveredStep] = useState(null);

  const selectedStep = lifecycleSteps.find((step) => step.id === activeStep);

  const handleStepClick = (stepId) => {
    setActiveStep(stepId);
    onStepSelect?.(stepId);
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
      id="workflow"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-blue-900/20 via-purple-900/10 to-transparent blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-emerald-900/10 via-cyan-900/20 to-transparent blur-3xl" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-[1px] w-[1px] rounded-full bg-blue-500/30"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${
                  3 + Math.random() * 4
                }s infinite ease-in-out`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Header Section */}
      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/50 px-4 py-2 backdrop-blur-sm">
          <Workflow className="h-4 w-4 text-blue-400" />
          <span className="text-sm font-medium text-slate-300">
            End-to-End Automation
          </span>
        </div>

        <h1 className="mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl md:text-6xl">
          Banking Lifecycle
          <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Automation Platform
          </span>
        </h1>

        <p className="mx-auto max-w-3xl text-lg text-slate-400">
          Explore how modern financial platforms automate every step — from
          onboarding to reconciliation — with enterprise-grade speed, security,
          and intelligence.
        </p>
      </div>

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-24">
        {/* Flow Timeline */}
        <div className="relative mb-12">
          {/* Steps */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {lifecycleSteps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Connection Arrows */}
                {index < lifecycleSteps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 backdrop-blur-sm lg:flex">
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                )}

                <button
                  onClick={() => handleStepClick(step.id)}
                  onMouseEnter={() => setHoveredStep(step.id)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className={`group relative w-full overflow-hidden rounded-2xl border p-8 text-left transition-all duration-500 ${
                    activeStep === step.id
                      ? `border-${
                          step.color.split("-")[1]
                        }-500/50 bg-gradient-to-br from-slate-900/60 to-slate-900/40 shadow-2xl scale-105`
                      : "border-slate-700/50 bg-slate-900/30 hover:bg-slate-900/50 hover:scale-[1.02]"
                  }`}
                >
                  {/* Hover Glow */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${
                      step.color
                    } opacity-0 transition-opacity duration-500 group-hover:opacity-10 ${
                      activeStep === step.id ? "opacity-10" : ""
                    }`}
                  />

                  {/* Step Number */}
                  <div className="absolute -left-3 -top-3 flex h-15 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-sm font-bold text-slate-400">
                    0{index + 1}
                  </div>

                  {/* Step Info */}
                  <h3 className="mb-2 text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mb-4 text-sm text-slate-400">
                    {step.description}
                  </p>

                  {/* Hover Indicator */}
                  <div className="flex items-center gap-2 text-sm text-blue-400 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span>Explore details</span>
                    <ExternalLink className="h-3 w-3" />
                  </div>

                  {/* Active Indicator */}
                  {activeStep === step.id && (
                    <div className="absolute -bottom-1 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-current to-transparent" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        {selectedStep && (
          <div className="animate-fade-in overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-900/60 to-slate-900/30 backdrop-blur-xl shadow-2xl">
            {/* Panel Header */}
            <div className="border-b border-slate-700/50 p-8">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-6">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedStep.color} shadow-lg`}
                  >
                    <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
                      {selectedStep.icon}
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center gap-3">
                      <h2 className="text-2xl font-bold text-white">
                        {selectedStep.title}
                      </h2>
                      <div className="rounded-full bg-emerald-900/30 px-3 py-1 text-xs font-medium text-emerald-400">
                        <Zap className="mr-1 inline h-3 w-3" />
                        Live Automation
                      </div>
                    </div>
                    <p className="max-w-2xl text-slate-400">
                      {selectedStep.description}
                    </p>
                  </div>
                </div>
                <div className="hidden items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/50 px-4 py-2 text-sm text-slate-400 lg:flex">
                  <Clock className="h-4 w-4" />
                  <span>Updated in real-time</span>
                </div>
              </div>
            </div>

            {/* Panel Content */}
            <div className="grid gap-8 p-8 lg:grid-cols-2">
              {/* Features */}
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-lg bg-blue-900/30 p-2">
                    <Sparkles className="h-5 w-5 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Key Capabilities
                  </h3>
                </div>
                <div className="space-y-4">
                  {selectedStep.details.map((detail, i) => (
                    <div
                      key={i}
                      className="group flex items-start gap-4 rounded-xl border border-slate-700/30 bg-slate-900/30 p-4 transition-all hover:border-slate-700/50 hover:bg-slate-900/50"
                    >
                      <div
                        className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br ${selectedStep.color} p-1`}
                      >
                        <CheckCircle className="h-3 w-3 text-white" />
                      </div>
                      <div>
                        <p className="text-white">{detail}</p>
                        <div className="mt-1 flex items-center gap-2">
                          <div className="h-1 w-16 rounded-full bg-slate-700/50">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                              style={{ width: `${85 + i * 5}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">
                            {85 + i * 5}% adoption
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats & Metrics */}
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-lg bg-emerald-900/30 p-2">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Performance Metrics
                  </h3>
                </div>
                <div className="space-y-6">
                  {selectedStep.stats.map((stat, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-700/30 bg-gradient-to-br from-slate-900/50 to-slate-900/30 p-6"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-400">
                          {stat.label}
                        </span>
                        <div className="flex items-center gap-2 rounded-full bg-emerald-900/20 px-3 py-1">
                          <Target className="h-3 w-3 text-emerald-400" />
                          <span className="text-xs font-medium text-emerald-400">
                            {stat.trend}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white">
                          {stat.value}
                        </span>
                        <div className="h-2 flex-1 rounded-full bg-slate-800/50">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${selectedStep.color}`}
                            style={{
                              width:
                                stat.value.includes("$") ||
                                stat.value.includes("+")
                                  ? "100%"
                                  : parseInt(stat.value) + "%",
                            }}
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="h-3 w-3" />
                        <span>Updated daily</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="mt-8 rounded-xl border border-slate-700/30 bg-slate-900/30 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-slate-400">
                        Automation Impact
                      </h4>
                      <p className="mt-1 text-sm text-slate-500">
                        Average improvement across all metrics
                      </p>
                    </div>
                    <div className="rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-2">
                      <span className="text-sm font-bold text-white">
                        +68% Efficiency
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
