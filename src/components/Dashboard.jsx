import { useState, useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  EyeOff,
  Filter,
  Zap,
  RefreshCw,
  Download,
  ChevronRight,
  Sparkles,
  BarChart3,
  PieChart,
  Target,
  Shield,
  Lock,
  Bell,
  Search,
  MoreVertical,
  Play,
  Pause,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  CreditCard,
  Building,
  Globe,
} from "lucide-react";

/* -------------------- Animated Metric Card -------------------- */

function MetricCard({
  title,
  value,
  change,
  trend,
  icon,
  onClick,
  isActive,
  unit = "",
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isValueVisible, setIsValueVisible] = useState(true);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        group relative cursor-pointer overflow-hidden rounded-2xl border bg-gradient-to-br
        from-gray-900/50 to-gray-800/30 p-5 backdrop-blur-xl transition-all duration-500
        ${
          isActive
            ? "border-blue-500/50 shadow-2xl shadow-blue-500/20 scale-[1.02]"
            : "border-gray-700/50 hover:border-blue-400/30 hover:shadow-lg hover:shadow-blue-500/10"
        }
      `}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Floating particles */}
      {isHovered && (
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-blue-400/30 animate-float"
              style={{
                left: `${20 + i * 15}%`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`
              rounded-xl p-2.5 transition-all duration-300
              ${
                isActive
                  ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg"
                  : "bg-gray-800/50 group-hover:bg-blue-500/20 text-blue-400"
              }
            `}
            >
              {icon}
            </div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-gray-300">{title}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsValueVisible(!isValueVisible);
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {isValueVisible ? (
                  <EyeOff className="h-3 w-3 text-gray-500" />
                ) : (
                  <Eye className="h-3 w-3 text-gray-500" />
                )}
              </button>
            </div>
          </div>

          {/* Trend indicator */}
          <div
            className={`
            rounded-full px-2.5 py-1 text-xs font-semibold transition-all
            ${
              trend === "up"
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-rose-500/20 text-rose-400"
            }
            ${isActive ? "scale-110" : ""}
          `}
          >
            {trend === "up" ? (
              <ArrowUpRight className="inline h-3 w-3 mr-1" />
            ) : (
              <ArrowDownRight className="inline h-3 w-3 mr-1" />
            )}
            {change}
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            {isValueVisible ? (
              <>
                <div className="text-2xl font-bold text-white font-mono tracking-tight">
                  {value}
                </div>
                {unit && <span className="text-sm text-gray-400">{unit}</span>}
              </>
            ) : (
              <div className="flex items-center gap-2">
                <div className="h-6 w-32 rounded-full bg-gray-700/50">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500/50 to-cyan-500/50"
                    style={{ width: "85%" }}
                  />
                </div>
                <Lock className="h-3 w-3 text-gray-600" />
              </div>
            )}
          </div>

          {/* Quick action */}
          <button className="opacity-0 group-hover:opacity-100 -rotate-45 transition-all hover:rotate-0">
            <ChevronRight className="h-4 w-4 text-blue-400" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-gray-800/50">
          <div
            className={`
              h-full rounded-full transition-all duration-1000
              ${
                trend === "up"
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                  : "bg-gradient-to-r from-rose-500 to-rose-400"
              }
            `}
            style={{ width: trend === "up" ? "85%" : "15%" }}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------- Interactive Transaction Row -------------------- */

function TransactionRow({ id, type, amount, account, time, status, index }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const statusConfig = {
    completed: {
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-gradient-to-br from-emerald-900/30 to-emerald-800/20",
      label: "Completed",
      pulse: false,
    },
    pending: {
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-gradient-to-br from-amber-900/30 to-amber-800/20",
      label: "Pending",
      pulse: true,
    },
    flagged: {
      icon: AlertTriangle,
      color: "text-rose-400",
      bg: "bg-gradient-to-br from-rose-900/30 to-rose-800/20",
      label: "Flagged",
      pulse: true,
    },
    processing: {
      icon: Zap,
      color: "text-blue-400",
      bg: "bg-gradient-to-br from-blue-900/30 to-blue-800/20",
      label: "Processing",
      pulse: true,
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;
  const amountNum = parseFloat(amount.replace(/[$,]/g, ""));

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsExpanded(!isExpanded)}
      className={`
        group relative cursor-pointer overflow-hidden rounded-xl border
        bg-gradient-to-r from-gray-900/50 to-gray-800/30 p-4
        transition-all duration-300
        ${
          isHovered
            ? "border-blue-400/30 scale-[1.01] shadow-lg shadow-blue-500/10"
            : "border-gray-700/30"
        }
        ${isExpanded ? "mb-2" : ""}
      `}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Live indicator */}
      {config.pulse && (
        <div className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 animate-ping rounded-full bg-current opacity-75" />
      )}

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`relative rounded-lg p-2.5 ${config.bg}`}>
            <Icon className={`h-4 w-4 ${config.color}`} />
            {config.pulse && (
              <div className="absolute inset-0 animate-ping rounded-lg bg-current opacity-20" />
            )}
          </div>

          <div>
            <div className="flex items-center gap-3">
              <p className="text-sm font-semibold text-white">{account}</p>
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${config.bg} ${config.color}`}
              >
                {config.label}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-xs font-mono text-gray-400">{id}</p>
              <div className="h-1 w-1 rounded-full bg-gray-600" />
              <p className="text-xs text-gray-500">{time}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-center gap-2">
              <p
                className={`text-lg font-bold font-mono ${
                  type === "deposit" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {type === "deposit" ? "+" : "-"}
                {amount}
              </p>
              {amountNum > 50000 && (
                <Sparkles className="h-3 w-3 text-amber-400" />
              )}
            </div>
            <p className="mt-1 text-xs text-gray-400">
              {type === "deposit" ? "Inbound" : "Outbound"} • {time}
            </p>
          </div>

          <ChevronRight
            className={`h-4 w-4 text-gray-500 transition-transform duration-300 ${
              isExpanded ? "rotate-90" : ""
            }`}
          />
        </div>
      </div>

      {/* Expanded details */}
      {isExpanded && (
        <div className="mt-4 animate-slide-down border-t border-gray-700/30 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-gray-800/30 p-3">
              <p className="text-xs text-gray-400">Transaction Type</p>
              <p className="mt-1 text-sm font-medium text-white">
                {type.toUpperCase()}
              </p>
            </div>
            <div className="rounded-lg bg-gray-800/30 p-3">
              <p className="text-xs text-gray-400">Risk Level</p>
              <p className="mt-1 text-sm font-medium text-emerald-400">Low</p>
            </div>
            <div className="rounded-lg bg-gray-800/30 p-3">
              <p className="text-xs text-gray-400">Location</p>
              <p className="mt-1 text-sm font-medium text-white">
                New York, US
              </p>
            </div>
            <div className="rounded-lg bg-gray-800/30 p-3">
              <p className="text-xs text-gray-400">Channel</p>
              <p className="mt-1 text-sm font-medium text-white">Mobile App</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button className="rounded-lg bg-blue-500/20 px-3 py-1.5 text-xs font-medium text-blue-400 transition hover:bg-blue-500/30">
              View Details
            </button>
            <button className="rounded-lg border border-gray-700/50 px-3 py-1.5 text-xs font-medium text-gray-400 transition hover:bg-gray-800/50">
              Flag for Review
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------- Enhanced Dashboard Section -------------------- */

export default function DashboardSection({ onMetricClick }) {
  const [activeMetric, setActiveMetric] = useState("deposits");
  const [filter, setFilter] = useState("all");
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [timeRange, setTimeRange] = useState("today");

  const metrics = [
    {
      key: "deposits",
      title: "Today's Deposits",
      value: "$2.8M",
      change: "+12.5%",
      trend: "up",
      icon: <DollarSign className="h-5 w-5" />,
      unit: "USD",
    },
    {
      key: "transactions",
      title: "Transactions",
      value: "1,247",
      change: "+8.2%",
      trend: "up",
      icon: <Activity className="h-5 w-5" />,
      unit: "count",
    },
    {
      key: "accounts",
      title: "Active Accounts",
      value: "8,429",
      change: "+3.1%",
      trend: "up",
      icon: <Users className="h-5 w-5" />,
      unit: "users",
    },
    {
      key: "anomalies",
      title: "Anomalies",
      value: "3",
      change: "-66%",
      trend: "down",
      icon: <AlertTriangle className="h-5 w-5" />,
      unit: "detected",
    },
  ];

  const transactions = [
    {
      id: "TXN-9847",
      type: "deposit",
      amount: "$45,230",
      account: "First National Bank",
      time: "2 min ago",
      status: "completed",
    },
    {
      id: "TXN-9846",
      type: "deposit",
      amount: "$12,500",
      account: "Metro Credit Union",
      time: "5 min ago",
      status: "processing",
    },
    {
      id: "TXN-9845",
      type: "deposit",
      amount: "$89,100",
      account: "Pacific Savings",
      time: "8 min ago",
      status: "flagged",
    },
    {
      id: "TXN-9844",
      type: "withdrawal",
      amount: "$5,000",
      account: "Summit Bank",
      time: "12 min ago",
      status: "pending",
    },
    {
      id: "TXN-9843",
      type: "deposit",
      amount: "$156,780",
      account: "Heritage Financial",
      time: "15 min ago",
      status: "completed",
    },
    {
      id: "TXN-9842",
      type: "deposit",
      amount: "$32,450",
      account: "Unity Trust",
      time: "18 min ago",
      status: "completed",
    },
    {
      id: "TXN-9841",
      type: "withdrawal",
      amount: "$72,300",
      account: "Global Bank Corp",
      time: "22 min ago",
      status: "flagged",
    },
  ];

  // Filter transactions
  const filtered = transactions.filter((tx) => {
    if (filter === "high")
      return parseFloat(tx.amount.replace(/[$,]/g, "")) > 50000;
    if (filter === "flagged") return tx.status === "flagged";
    if (filter === "deposits") return tx.type === "deposit";
    if (filter === "withdrawals") return tx.type === "withdrawal";
    if (searchQuery) {
      return (
        tx.account.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  // Simulate live updates
  useEffect(() => {
    if (!isAutoRefresh) return;

    const interval = setInterval(() => {
      // In a real app, this would fetch new data
      console.log("Auto-refreshing dashboard...");
    }, 10000);

    return () => clearInterval(interval);
  }, [isAutoRefresh]);

  const handleMetricClick = (key) => {
    setActiveMetric(key);
    onMetricClick?.(key);

    if (key === "anomalies") setFilter("flagged");
    else if (key === "deposits") setFilter("deposits");
    else setFilter("all");
  };

  const refreshData = () => {
    // In a real app, this would refresh the data
    console.log("Refreshing data...");
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"
      id="i-demo"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-blue-900/10 via-purple-900/5 to-transparent blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-emerald-900/5 via-cyan-900/10 to-transparent blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex-1">
              {/* Badge */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-gray-800 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-sm font-medium text-gray-300">
                  Live Dashboard v2.1
                </span>
                <Sparkles className="h-3 w-3 text-blue-400" />
              </div>

              {/* Main Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                <span className="block">Financial Intelligence</span>
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Dashboard
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg text-gray-400 max-w-2xl mb-6">
                Real-time monitoring, AI-powered insights, and automated alerts
                for modern financial operations.
              </p>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2">
                  <Globe className="h-4 w-4 text-blue-400" />
                  <span className="text-sm text-gray-300">Global Coverage</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm text-gray-300">
                    Bank-Grade Security
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2">
                  <Zap className="h-4 w-4 text-amber-400" />
                  <span className="text-sm text-gray-300">
                    Real-time Processing
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={refreshData}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-800 bg-gray-900/50 px-6 py-3 font-medium text-gray-300 transition hover:bg-gray-800/50 hover:text-white"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isAutoRefresh ? "animate-spin" : ""}`}
                />
                Refresh Data
              </button>
              <button
                onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-800 bg-gray-900/50 px-6 py-3 font-medium text-gray-300 transition hover:bg-gray-800/50 hover:text-white"
              >
                {isAutoRefresh ? (
                  <>
                    <Pause className="h-4 w-4 text-amber-400" />
                    Pause Auto-refresh
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-emerald-400" />
                    Resume Auto-refresh
                  </>
                )}
              </button>
              <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white transition hover:from-blue-500 hover:to-purple-500">
                <Download className="h-4 w-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="inline-flex rounded-xl border border-gray-800 bg-gray-900/50 p-1 backdrop-blur-sm">
              {["today", "week", "month", "quarter", "year"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`
                    rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300
                    ${
                      timeRange === range
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                        : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                    }
                  `}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-lg border border-gray-800 bg-gray-900/50 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-sm text-gray-300">
                  System: Operational
                </span>
              </div>
              <button className="relative rounded-lg border border-gray-800 bg-gray-900/50 p-2.5 hover:bg-gray-800/50">
                <Bell className="h-5 w-5 text-gray-400 hover:text-amber-400 transition-colors" />
                <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-rose-500 animate-pulse"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard
              key={metric.key}
              {...metric}
              onClick={() => handleMetricClick(metric.key)}
              isActive={activeMetric === metric.key}
            />
          ))}
        </div>

        {/* Main Dashboard Content */}
        <div className="rounded-3xl border border-gray-800 bg-gradient-to-br from-gray-900/60 to-gray-900/30 p-6 backdrop-blur-xl shadow-2xl">
          {/* Panel Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="rounded-xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-3">
                    <Target className="h-7 w-7 text-blue-400" />
                  </div>
                  <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-emerald-500 animate-pulse"></div>
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Transaction Monitoring
                  </h2>
                  <p className="mt-2 text-gray-400">
                    Real-time tracking and analysis of {filtered.length}{" "}
                    transactions
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search transactions, accounts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-gray-800 bg-gray-900/50 py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 backdrop-blur-sm focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Filters */}
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <div className="flex gap-1 rounded-xl border border-gray-800 bg-gray-900/50 p-1 backdrop-blur-sm">
                    {["all", "deposits", "withdrawals", "high", "flagged"].map(
                      (f) => (
                        <button
                          key={f}
                          onClick={() => setFilter(f)}
                          className={`
                          rounded-lg px-3 py-2 text-xs font-medium transition-all duration-300
                          ${
                            filter === f
                              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                              : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                          }
                        `}
                        >
                          {f === "all"
                            ? "All"
                            : f === "high"
                            ? ">$50K"
                            : f === "flagged"
                            ? "Flagged"
                            : f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {filtered.slice(0, 6).map((tx, index) => (
              <TransactionRow key={tx.id} index={index} {...tx} />
            ))}

            {filtered.length === 0 ? (
              <div className="py-16 text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border border-gray-800 bg-gray-900/50">
                  <Search className="h-8 w-8 text-gray-600" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  No transactions found
                </h3>
                <p className="mt-2 text-gray-400">
                  Try adjusting your filters or search query
                </p>
              </div>
            ) : (
              filtered.length > 6 && (
                <div className="pt-6 text-center">
                  <button className="inline-flex items-center gap-2 rounded-xl border border-gray-800 bg-gradient-to-r from-gray-900/50 to-gray-800/30 px-6 py-3 font-medium text-gray-300 transition hover:bg-gray-800/50 hover:text-white">
                    Load More Transactions
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )
            )}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Avg. Transaction",
              value: "$42,850",
              change: "+8.3%",
              icon: <DollarSign className="h-4 w-4" />,
              color: "text-emerald-400",
            },
            {
              label: "Success Rate",
              value: "99.7%",
              change: "+0.2%",
              icon: <CheckCircle className="h-4 w-4" />,
              color: "text-emerald-400",
            },
            {
              label: "Processing Time",
              value: "127ms",
              change: "+12ms",
              icon: <Zap className="h-4 w-4" />,
              color: "text-rose-400",
            },
            {
              label: "Active Alerts",
              value: "7",
              change: "-3",
              icon: <Bell className="h-4 w-4" />,
              color: "text-emerald-400",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900/30 to-gray-800/30 p-6 transition-all hover:border-blue-500/30 hover:bg-gray-900/50"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-400">{stat.label}</div>
                <div className={`rounded-lg bg-gray-800/50 p-2 ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div className="text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div
                  className={`flex items-center gap-1 text-xs ${stat.color}`}
                >
                  {stat.change.includes("-") ? (
                    <ArrowDownRight className="h-3 w-3" />
                  ) : (
                    <ArrowUpRight className="h-3 w-3" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-gray-800/50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
                  style={{ width: `${80 - index * 15}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-10px) translateX(5px);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}
