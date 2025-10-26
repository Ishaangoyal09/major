import React from 'react';
import { ArrowRight, Shield } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-30"></div>
      
      <div className="text-center z-10 max-w-5xl mx-auto">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-8 shadow-2xl">
          <Shield className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent mb-6 leading-tight">
          AI-Powered <br />SMARTGUARD
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-300 mb-6 font-light">
          Your Intelligent Companion for Cybersecurity & System Monitoring
        </p>
        
        <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Monitor, analyze, and secure your system with real-time AI insights for performance, 
          traffic, and threat detection.
        </p>
        
        <button
          onClick={onGetStarted}
          className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-2xl text-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-500/30 transform hover:scale-105 transition-all duration-200 shadow-2xl hover:shadow-blue-500/25 flex items-center gap-3 mx-auto"
        >
          Get Started
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Hero;