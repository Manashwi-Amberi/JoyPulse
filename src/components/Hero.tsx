import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full opacity-40 animate-pulse"
            style={{
              background: 'linear-gradient(to right, #4A00E0, #8E2DE2)',
              left: particle.x + '%',
              top: particle.y + '%',
              animationDelay: particle.delay + 's',
              animation: `float 6s ease-in-out infinite ${particle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Background Rings */}
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <div className="absolute w-72 h-72 rounded-full border border-purple-500 opacity-30 animate-ping"></div>
        <div className="absolute w-96 h-96 rounded-full border border-purple-400 opacity-20"></div>
        <div className="absolute w-[28rem] h-[28rem] rounded-full border border-purple-300 opacity-10"></div>
      </div>
      <div className="absolute inset-0 bg-rings-pattern animate-pulse-rings"></div>

      {/* Pulse Ripple Effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="pulse-ring"></div>
        <div className="pulse-ring" style={{ animationDelay: '1s' }}></div>
        <div className="pulse-ring" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="mb-8 animate-bounce">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 pulse-logo"
            style={{
              background: 'linear-gradient(to right, #4A00E0, #8E2DE2)'
            }}
          >
            <Heart className="w-10 h-10 text-white animate-pulse" />
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-fade-in" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
          Joy
          <span
            style={{
              background: 'linear-gradient(to right, #4A00E0, #8E2DE2)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              fontFamily: 'Athiti, Arial, sans-serif'
            }}
          >
            Pulse
          </span>
        </h1>

  <p className="text-2xl md:text-3xl text-gray-300 mb-8 animate-fade-in-delay">
          Decode your mood. Reclaim your rhythm.
        </p>

  <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in-delay-2">
          An AI-powered productivity assistant that understands your emotions and suggests the
          perfect tasks to match your mood, helping you work smarter and feel better.
        </p>

        <button
          className="group text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl animate-fade-in-delay-3"
          style={{
            background: 'linear-gradient(to right, #4A00E0, #8E2DE2)'
          }}
          onClick={() => {
            const el = document.getElementById('livedemo-section');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <span className="flex items-center">
            Try JoyPulse Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <Sparkles className="ml-2 w-5 h-5 animate-pulse" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
