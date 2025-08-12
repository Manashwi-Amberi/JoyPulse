import React, { useState, useEffect } from 'react';
import { MessageSquare, Brain, Lightbulb, ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      icon: MessageSquare,
      title: "Type How You Feel",
      description: "Share your current mood or thoughts in natural language",
    },
    {
      icon: Brain,
      title: "Sentiment Detection",
      description: "AI analyzes your emotional state using advanced NLP",
    },
    {
      icon: Lightbulb,
      title: "Smart Suggestions",
      description: "Get personalized task recommendations based on your mood",
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
            How It <span className="bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] text-transparent bg-clip-text">Works</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Three simple steps to transform your productivity through emotional intelligence
          </p>
        </div>

        <div className="relative">
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              
              return (
                <div key={index} className="text-center group">
                  <div
                    className={`relative inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 transition-all duration-500 transform ${
                      isActive ? 'scale-110 shadow-lg' : 'scale-100'
                    } bg-gradient-to-br from-[#4A00E0] to-[#8E2DE2]`}
                  >
                    <Icon
                      className={`w-12 h-12 text-white transition-all duration-300 ${
                        isActive ? 'animate-pulse' : ''
                      }`}
                    />
                    
                    {/* Pulse Effect for Active Step */}
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-full animate-ping bg-gradient-to-br from-[#4A00E0] to-[#8E2DE2] opacity-20"
                      ></div>
                    )}
                  </div>

                  <h3
                    className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-gray-300'
                    }`}
                    style={{ fontFamily: 'Athiti, Arial, sans-serif' }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`text-gray-400 transition-all duration-300 ${
                      isActive ? 'text-gray-200 scale-105' : ''
                    }`}
                  >
                    {step.description}
                  </p>

                  {/* Arrow for mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden flex justify-center mt-6">
                      <ArrowRight className="w-6 h-6 text-gray-500" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Progress Indicator */}
          <div className="flex justify-center mt-12 space-x-2">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] scale-125'
                    : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
