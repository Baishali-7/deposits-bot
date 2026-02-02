import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, X, MessageCircle } from "lucide-react";

const botResponses = {
  "today's deposits":
    "📊 **Today's Deposit Summary**\n\n• Total Deposits: **$2,847,392.00**\n• Transaction Count: **1,247**\n• Average Deposit: **$2,283.15**\n• Peak Hour: **10:00 AM - 11:00 AM**\n\nAll transactions have been reconciled. No anomalies detected.",
  "total deposits":
    "📊 **Today's Deposit Summary**\n\n• Total Deposits: **$2,847,392.00**\n• Transaction Count: **1,247**\n• Average Deposit: **$2,283.15**\n• Peak Hour: **10:00 AM - 11:00 AM**\n\nAll transactions have been reconciled. No anomalies detected.",
  reconciliation:
    "🔍 **Reconciliation Status**\n\nI've analyzed today's reconciliation data:\n\n✅ **1,244** transactions matched perfectly\n⚠️ **3** transactions flagged for review:\n\n1. **TXN-8847** - Amount variance of $0.02 (rounding)\n2. **TXN-9012** - Duplicate entry detected\n3. **TXN-9156** - Timestamp mismatch (resolved)\n\nWould you like me to auto-resolve the rounding variance?",
  mismatch:
    "🔍 **Reconciliation Mismatch Analysis**\n\nMismatches typically occur due to:\n\n1. **Timing Differences** - Transactions crossing midnight\n2. **Rounding Variances** - Sub-cent calculations\n3. **Duplicate Entries** - Network retries\n4. **System Delays** - Core banking sync lag\n\nOur AI automatically detects 99.7% of mismatches and suggests resolutions. Want me to show today's flagged items?",
  automation:
    "🤖 **How Deposit Automation Reduces Errors**\n\n**Manual Process:**\n• 4.2% average error rate\n• 45 minutes per reconciliation\n• Delayed anomaly detection\n\n**With Deposits.bot:**\n• 0.03% error rate (99.3% reduction)\n• Real-time reconciliation\n• Instant anomaly alerts\n• $847K average annual savings\n\nWant to see a live demo of our automation engine?",
  errors:
    "🤖 **How Deposit Automation Reduces Errors**\n\n**Manual Process:**\n• 4.2% average error rate\n• 45 minutes per reconciliation\n• Delayed anomaly detection\n\n**With Deposits.bot:**\n• 0.03% error rate (99.3% reduction)\n• Real-time reconciliation\n• Instant anomaly alerts\n• $847K average annual savings\n\nWant to see a live demo of our automation engine?",
  anomaly:
    "🚨 **Anomaly Detection System**\n\nI continuously monitor for:\n\n• **Velocity Anomalies** - Unusual transaction frequency\n• **Amount Outliers** - Statistical deviations\n• **Pattern Breaks** - Behavioral changes\n• **Timing Issues** - Off-hours activity\n\nCurrent Status: **All Clear** ✅\nLast anomaly detected: 3 days ago (resolved)",
  onboarding:
    "📋 **Account Onboarding Flow**\n\n1. **Identity Verification** - KYC/AML checks (2 min)\n2. **Document Collection** - ID, proof of address\n3. **Risk Assessment** - Automated scoring\n4. **Account Creation** - Instant provisioning\n5. **Welcome Flow** - Initial deposit setup\n\nOur AI reduces onboarding time by 73% while maintaining 100% compliance.",
  compliance:
    "⚖️ **Compliance & Regulatory**\n\nDepositFlow maintains:\n\n• **SOC 2 Type II** certified\n• **PCI DSS** Level 1 compliant\n• **GDPR** & **CCPA** ready\n• Real-time **BSA/AML** monitoring\n• Automated **CTR** filing\n\nAll audit trails are immutable and exportable.",
  interest:
    "💰 **Interest Calculation Engine**\n\nOur system handles:\n\n• **Daily Accrual** - Precise to 8 decimal places\n• **Tiered Rates** - Automatic tier migration\n• **Promotional Rates** - Time-bound calculations\n• **Compounding** - Daily, monthly, quarterly\n\nCalculations are verified against 3 independent algorithms.",
  help: '👋 **I\'m your Deposits.bot Assistant!**\n\nI can help you with:\n\n• 📊 "Show today\'s total deposits"\n• 🔍 "Explain reconciliation mismatch"\n• 🤖 "How does automation reduce errors?"\n• 🚨 "Detect anomalies"\n• 📋 "Walk me through onboarding"\n• ⚖️ "Compliance requirements"\n\nWhat would you like to explore?',
  demo: "🎯 **Schedule a Live Demo**\n\nI'd love to show you DepositFlow in action!\n\nOur demo includes:\n• Live transaction processing\n• Real-time reconciliation\n• Anomaly detection showcase\n• Custom integration review\n\nWould you like me to connect you with our team? Just share your email and preferred time.",
  pricing:
    "💎 **DepositFlow Pricing**\n\nWe offer flexible pricing based on:\n\n• Transaction volume\n• Number of accounts\n• Feature requirements\n\n**Typical ROI:** 340% in Year 1\n**Average Savings:** $847K/year\n\nWant me to prepare a custom quote based on your institution's size?",
};

function getBotResponse(message) {
  const lowerMessage = message.toLowerCase();

  for (const [key, response] of Object.entries(botResponses)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }

  if (
    lowerMessage.includes("hello") ||
    lowerMessage.includes("hi") ||
    lowerMessage.includes("hey")
  ) {
    return '👋 Hello! I\'m your Deposits.bot assistant. I\'m here to help you understand automated deposit management.\n\nTry asking me:\n• "Show today\'s deposits"\n• "How does automation reduce errors?"\n• "Explain reconciliation"\n\nWhat would you like to know?';
  }

  return (
    "I understand you're asking about **\"" +
    message +
    '"**.\n\nI can help you with deposit automation, reconciliation, compliance, and more. Try asking:\n\n• "Show today\'s total deposits"\n• "Explain a reconciliation mismatch"\n• "How does deposit automation reduce errors?"\n\nOr type **help** for a full list of topics!'
  );
}

export function ChatBot({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "bot",
      content:
        "👋 Welcome to **Deposits.bot**!\n\nI'm your intelligent assistant for automated deposit management. Ask me anything about:\n\n• Today's deposit activity\n• Reconciliation status\n• Automation benefits\n• Compliance & security\n\nHow can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate bot thinking
    await new Promise((resolve) =>
      setTimeout(resolve, 800 + Math.random() * 700)
    );

    const botMessage = {
      id: (Date.now() + 1).toString(),
      role: "bot",
      content: getBotResponse(input),
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, botMessage]);
  };

  const quickActions = [
    "Show today's deposits",
    "Detect anomalies",
    "Automation benefits",
  ];

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={onToggle}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 to-purple-600 text-white shadow-lg transition-all hover:scale-105 hover:shadow-blue-500/25 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Panel */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-2xl transition-all duration-300 ${
          isOpen
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30">
              <Bot className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Deposits.bot</h3>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                <span className="text-xs text-gray-400">Online</span>
              </div>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="h-8 w-8 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user" ? "flex-row-reverse" : "flex-row"
              } animate-fade-in`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  message.role === "user"
                    ? "bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-800/30"
                    : "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
                }`}
              >
                {message.role === "user" ? (
                  <User className="h-4 w-4 text-blue-400" />
                ) : (
                  <Sparkles className="h-4 w-4 text-purple-400" />
                )}
              </div>
              <div
                className={`max-w-[280px] rounded-2xl px-4 py-2.5 text-sm ${
                  message.role === "user"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-md"
                    : "bg-gray-800 text-gray-200 border border-gray-700 rounded-tl-md"
                }`}
              >
                <div className="whitespace-pre-wrap leading-relaxed">
                  {message.content.split("**").map((part, i) =>
                    i % 2 === 1 ? (
                      <strong key={i} className="font-semibold">
                        {part}
                      </strong>
                    ) : (
                      part
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3 animate-fade-in">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700">
                <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" />
              </div>
              <div className="rounded-2xl rounded-tl-md bg-gray-800 border border-gray-700 px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="border-t border-gray-800 bg-gray-900/50 px-4 py-2">
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action}
                onClick={() => {
                  setInput(action);
                }}
                className="rounded-full bg-gray-800 hover:bg-gray-700 border border-gray-700 px-3 py-1 text-xs text-gray-300 hover:text-white transition-colors duration-200"
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-gray-800 bg-gray-900/80 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about deposits..."
              className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
              onKeyPress={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-2 text-white hover:from-blue-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!input.trim()}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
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
          animation: fade-in 0.3s ease-out;
        }

        .overflow-y-auto {
          scrollbar-width: thin;
          scrollbar-color: #4b5563 #1f2937;
        }

        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }

        .overflow-y-auto::-webkit-scrollbar-track {
          background: #1f2937;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb {
          background-color: #4b5563;
          border-radius: 3px;
        }
      `}</style>
    </>
  );
}
