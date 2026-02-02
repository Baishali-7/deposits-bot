import { Check, X, ArrowRight, Bot, Sparkles } from "lucide-react";

export function ComparisonSection({ onAskBot }) {
  const comparisons = [
    {
      category: "Transaction Processing",
      legacy: "Batch processing, 24-48 hour delays",
      modern: "Real-time processing in <100ms",
      icon: "⚡",
    },
    {
      category: "Reconciliation",
      legacy: "Manual matching, 4+ hours daily",
      modern: "AI-powered auto-matching, instant",
      icon: "🤖",
    },
    {
      category: "Error Rate",
      legacy: "4.2% average error rate",
      modern: "0.03% error rate (99.3% reduction)",
      icon: "📉",
    },
    {
      category: "Anomaly Detection",
      legacy: "Discovered days or weeks later",
      modern: "Real-time alerts within seconds",
      icon: "🚨",
    },
    {
      category: "Account Onboarding",
      legacy: "2-5 business days",
      modern: "3.5 minutes average",
      icon: "🚀",
    },
    {
      category: "Compliance Reporting",
      legacy: "Manual data compilation",
      modern: "Automated regulatory reports",
      icon: "📊",
    },
  ];

  return (
    <section
      className="py-20 bg-gradient-to-b from-slate-950 to-black relative overflow-hidden"
      id="comparison"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-transparent to-purple-900/10"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full border border-gray-800">
            <Sparkles className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">
              Revolutionary Comparison
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-bold tracking-tight lg:text-4xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Legacy Systems vs <span className="text-white">Deposits.BOT</span>
          </h2>
          <p className="mx-auto max-w-2xl text-gray-400">
            See how automated deposit management transforms your financial
            operations
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Legacy Card */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/30 to-orange-500/30 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
            <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-1 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
              <div className="p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-red-900/30 to-orange-900/30 border border-red-800/30">
                    <X className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Legacy Systems
                    </h3>
                    <p className="text-sm text-gray-400">
                      Outdated manual processes
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-6">
                {comparisons.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-800/50 transition-colors duration-200"
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-gray-200">
                          {item.category}
                        </p>
                        <X className="h-4 w-4 text-red-400/60" />
                      </div>
                      <p className="text-sm text-gray-400">{item.legacy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Modern Card */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-1 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
              <div className="p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30">
                    <Check className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Deposits.BOT
                    </h3>
                    <p className="text-sm text-gray-400">
                      Modern automation platform
                    </p>
                  </div>
                  <div className="ml-auto px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
                    <span className="text-sm font-medium text-blue-300">
                      Recommended
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-6">
                {comparisons.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-800/50 transition-colors duration-200"
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-gray-200">
                          {item.category}
                        </p>
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                          <Check className="h-4 w-4 text-green-400" />
                        </div>
                      </div>
                      <p className="text-sm text-gray-400">{item.modern}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Comparison */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">99.3%</div>
            <div className="text-sm text-gray-400">Error Reduction</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">3000x</div>
            <div className="text-sm text-gray-400">Faster Processing</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400">24/7</div>
            <div className="text-sm text-gray-400">Real-time Monitoring</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-pink-400">98%</div>
            <div className="text-sm text-gray-400">Automation Rate</div>
          </div>
        </div>

        {/* Bot CTA */}
        <div className="mt-16 text-center relative">
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
            <div className="h-20 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent"></div>
          </div>

          <button
            onClick={() => onAskBot("How does automation reduce errors?")}
            className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:from-blue-500 hover:to-purple-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/25 hover:scale-105"
          >
            <div className="absolute -inset-4 bg-blue-500/10 rounded-full blur-xl group-hover:blur-2xl transition duration-500"></div>
            <div className="relative flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <Bot className="h-5 w-5" />
              </div>
              <span className="text-lg">Ask AI Assistant for Details</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
            </div>
          </button>

          <p className="mt-4 text-sm text-gray-500">
            Get personalized insights about automation benefits
          </p>
        </div>
      </div>
    </section>
  );
}
