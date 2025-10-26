import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CallToAction from '../components/CallToAction';

const Homepage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Hero onGetStarted={() => navigate('/login')} />
      <Features />
      <CallToAction onGetStarted={() => navigate('/login')} />
    </div>
  );
};

export default Homepage;