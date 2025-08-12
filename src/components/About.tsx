import React from 'react';
import { Heart, Target, Users, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    { icon: Heart, title: 'Mental Wellness', description: 'Prioritizing emotional well-being in productivity tools' },
    { icon: Target, title: 'Smart Efficiency', description: 'AI-driven insights that match tasks to your mental state' },
    { icon: Users, title: 'Human-Centered', description: 'Technology that understands and adapts to human emotions' },
    { icon: Lightbulb, title: 'Innovation', description: 'Pioneering the intersection of AI and emotional intelligence' }
  ];

  return (
    <section id="about" className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Story Content */}
          <div>
            <h2 className="text-5xl font-bold mb-8" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
              My <span className="bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] bg-clip-text text-transparent">Story</span>
            </h2>
            
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              <p>
                As a Computer Science student, I’ve faced days where my mind just wasn’t in the right place to be productive — overwhelmed with thoughts, deadlines, and personal stress. I started noticing how often my emotional state affected the way I worked, and yet, the tools I used never seemed to care how I felt.
              </p>
              <p>
                <strong className="text-white">JoyPulse was born from personal experience.</strong> That’s what sparked the idea for JoyPulse. During tough days, sometimes I needed creative tasks to feel better, and other times I needed something routine just to stay grounded. I wanted to build something that could recognize those emotional shifts and guide task selection in a way that feels human — not robotic.
              </p>
              <p>
                With my knowledge of AI, natural language processing, and my own lived experiences, I created JoyPulse as a smarter, more empathetic productivity tool. It doesn’t just help you finish tasks — it helps you pick what’s right for you in the moment, blending productivity with mental well-being.
              </p>
              <p className="bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] bg-clip-text text-transparent font-semibold">
                "Technology should understand us, not the other way around."
              </p>
            </div>

            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border-l-4 border-[#8E2DE2]">
              <p className="font-['Poppins'] text-gray-300 italic">
                <strong className="text-white">Manashwi Amberi</strong> - Creator of JoyPulse<br/>AI Developer | B.Tech CSE Student | Building Tech That Understands Emotions
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div>
            <h3 className="text-3xl font-bold mb-8 text-center text-white" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
              Core Values
            </h3>
            
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="group text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#4A00E0] to-[#8E2DE2] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h4 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
                      {value.title}
                    </h4>
                    
                    <p className="text-gray-300 text-sm leading-relaxed" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Mission Statement */}
            <div className="mt-12 text-center">
              <div className="inline-block p-8 bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] rounded-2xl text-white">
                <h4 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
                  Our Mission
                </h4>
                <p className="text-lg max-w-md" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                  To make emotional intelligence an integral part of productivity, 
                  helping people work smarter by understanding their feelings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
