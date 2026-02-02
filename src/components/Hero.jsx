import {
  Bot,
  Sparkles,
  ArrowRight,
  Play,
  Shield,
  Zap,
  BarChart3,
  TrendingUp,
  CheckCircle,
  Lock,
  Clock,
  Users,
  ChevronRight,
  Target,
  LineChart,
  Server,
  BadgeCheck,
} from "lucide-react";

export function HeroSection({ onOpenChat }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b  from-slate-950 via-slate-900 to-slate-950">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0">
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_0)] bg-[size:40px_40px] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] dark:bg-[size:40px_40px]" />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-r from-blue-500/10 to-slate-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-r from-slate-500/10 to-blue-500/10 blur-3xl" />

        {/* Accent Lines */}
        <div className="absolute top-1/4 left-10 h-0.5 w-32 bg-gradient-to-r from-blue-600/40 via-blue-400/20 to-transparent" />
        <div className="absolute bottom-1/4 right-10 h-0.5 w-32 bg-gradient-to-l from-blue-600/40 via-blue-400/20 to-transparent" />
      </div>

      <div className="container relative mx-auto px-4 py-28 lg:py-36">
        <div className="mx-auto max-w-7xl">
          {/* Professional Header */}
          <div className="mb-20 text-center">
            {/* Trust Badge with Animation */}
            <div className="mb-10 inline-flex animate-fade-in items-center gap-3 rounded-full border border-slate-200/80 bg-white/80 px-6 py-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/80">
              <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-900/20">
                <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <div className="absolute inset-0 animate-ping rounded-full bg-blue-400/20" />
              </div>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Enterprise-Grade Deposit Automation
              </span>
              <BadgeCheck className="h-4 w-4 text-green-500" />
            </div>

            {/* Main Headline with Gradient */}
            <h1 className="mb-8">
              <span className="block bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-5xl font-bold text-transparent dark:from-white dark:to-slate-300 sm:text-6xl lg:text-7xl">
                Transform Your Deposit
              </span>
              <span className="block text-5xl font-bold text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
                Operations with{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-slate-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-blue-300 dark:to-slate-300">
                    Intelligent AI
                  </span>
                  <div className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-blue-600/50 to-slate-600/50" />
                </span>
              </span>
            </h1>

            {/* Subtitle with Highlight */}
            <p className="mx-auto mb-12 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 lg:text-xl">
              Streamline your deposit operations with our enterprise-grade
              platform that reduces manual work by{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                85%
              </span>{" "}
              while maintaining{" "}
              <span className="font-semibold text-green-600 dark:text-green-400">
                99.9% accuracy
              </span>{" "}
              and full regulatory compliance.
            </p>
          </div>

          {/* Enhanced CTA Section */}
          <div className="mb-24">
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              {/* Primary CTA with Glow Effect */}
              <button
                onClick={onOpenChat}
                className="group relative flex items-center gap-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 px-10 py-5 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:from-slate-800 hover:to-slate-700 hover:shadow-3xl dark:from-white dark:to-slate-200 dark:text-slate-900 dark:hover:from-slate-200 dark:hover:to-slate-300"
              >
                <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 dark:bg-slate-900/20">
                  <Bot className="h-6 w-6" />
                  <div className="absolute inset-0 animate-pulse rounded-lg bg-white/5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium opacity-80">
                    Start Free Trial
                  </div>
                  <div className="text-base">Get Started Today</div>
                </div>
                <ChevronRight className="ml-4 h-5 w-5 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600/20 to-slate-600/20 blur-xl transition-opacity group-hover:opacity-100" />
              </button>

              {/* Secondary CTA with Hover Animation */}
              <button className="group relative flex items-center gap-4 rounded-xl border border-slate-300/50 bg-white/80 px-10 py-5 text-lg font-semibold text-slate-800 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-slate-400/50 hover:bg-white hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600/50 dark:hover:bg-slate-800">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-slate-100 to-white shadow-inner dark:from-slate-700 dark:to-slate-800">
                  <Play className="h-5 w-5 fill-slate-700 text-slate-700 dark:fill-slate-300 dark:text-slate-300" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium opacity-80">
                    See Platform Demo
                  </div>
                  <div className="text-base">Watch Video Tour</div>
                </div>
              </button>
            </div>
          </div>

          {/* Enhanced Features Grid */}
          <div className="mb-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: "Real-time Processing",
                description:
                  "Instant deposit validation and automated clearing",
                color: "text-blue-500",
                bgColor:
                  "bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-900/10",
                borderColor: "border-blue-200/50 dark:border-blue-800/30",
              },
              {
                icon: Shield,
                title: "Regulatory Compliance",
                description: "Automated compliance checks and audit reporting",
                color: "text-green-500",
                bgColor:
                  "bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-900/20 dark:to-green-900/10",
                borderColor: "border-green-200/50 dark:border-green-800/30",
              },
              {
                icon: Clock,
                title: "24/7 Monitoring",
                description:
                  "Round-the-clock operations with intelligent alerts",
                color: "text-purple-500",
                bgColor:
                  "bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-900/20 dark:to-purple-900/10",
                borderColor: "border-purple-200/50 dark:border-purple-800/30",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Seamless integration with existing workflows",
                color: "text-orange-500",
                bgColor:
                  "bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-900/10",
                borderColor: "border-orange-200/50 dark:border-orange-800/30",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`group relative rounded-2xl border ${feature.borderColor} bg-white/50 p-8 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl dark:bg-slate-800/50`}
              >
                <div className="relative">
                  <div
                    className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl ${feature.bgColor}`}
                  >
                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-transparent via-current to-transparent transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>

          {/* Enhanced Performance Metrics */}
          <div className="relative mb-24 overflow-hidden rounded-3xl border border-slate-200/50 bg-slate-950 p-12 shadow-2xl dark:border-slate-700/50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-r from-blue-600/5 to-slate-600/5 blur-3xl" />

            <div className="relative">
              <div className="mb-12 text-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100/50 px-4 py-2 dark:bg-slate-700/50">
                  <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Quantifiable Results
                  </span>
                </div>
                <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
                  Enterprise Performance Metrics
                </h2>
                <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
                  Average improvements across our enterprise client base
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    value: "$847K",
                    label: "Annual Savings",
                    description: "Average reduction in operational costs",
                    icon: TrendingUp,
                    change: "+42%",
                  },
                  {
                    value: "99.7%",
                    label: "Accuracy Rate",
                    description: "Deposit reconciliation accuracy",
                    icon: CheckCircle,
                    change: "+3.2%",
                  },
                  {
                    value: "73%",
                    label: "Time Saved",
                    description: "Reduction in manual processing",
                    icon: Zap,
                    change: "+28%",
                  },
                  {
                    value: "340%",
                    label: "ROI",
                    description: "Average first-year return",
                    icon: LineChart,
                    change: "+120%",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="group rounded-2xl border border-slate-200/50 bg-white/50 p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-800/50"
                  >
                    <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-white shadow-inner dark:from-slate-700 dark:to-slate-800">
                      <stat.icon className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="mb-3 flex items-baseline gap-2">
                      <div className="text-3xl font-bold text-slate-900 dark:text-white">
                        {stat.value}
                      </div>
                      <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        {stat.change}
                      </div>
                    </div>
                    <div className="mb-3 text-lg font-semibold text-slate-800 dark:text-slate-200">
                      {stat.label}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      {stat.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
