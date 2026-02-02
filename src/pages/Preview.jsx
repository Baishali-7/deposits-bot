import React from "react";
import { useState } from "react";
import Header from "../components/Header";
import { HeroSection } from "../components/Hero";
import { LifecycleVisualizer } from "../components/Lifecycle";
import { ComparisonSection } from "../components/Comparison";
import Dashboard from "../components/Dashboard";
import { ChatBot } from "../components/Chatbot";
import { ContactSection, Footer } from "../components/Contact";

const Preview = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const handleAskBot = (question) => {
    setChatOpen(true);
  };
  return (
    <div>
      <Header />
      <HeroSection />
      <LifecycleVisualizer />

      <Dashboard />
      <ComparisonSection />
      <ContactSection />
      <Footer />
      <ChatBot isOpen={chatOpen} onToggle={() => setChatOpen(!chatOpen)} />
    </div>
  );
};

export default Preview;
