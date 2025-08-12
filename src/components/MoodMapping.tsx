import React, { useState } from 'react';
import { Smile, Frown, Zap, Meh, Heart, Brain } from 'lucide-react';

const MoodMapping: React.FC = () => {
  const [hoveredMood, setHoveredMood] = useState<string | null>(null);

  const moodCards = [
    {
      id: 'happy',
      icon: Smile,
      mood: 'Happy',
      bgFrom: 'from-[#4A00E0]',
      bgTo: 'to-[#8E2DE2]',
      tasks: [
        'Push your creative tasks',
        'Tackle complex problems',
        'Network and socialize',
        'Plan future projects'
      ]
    },
    {
      id: 'sad',
      icon: Frown,
      mood: 'Sad',
      bgFrom: 'from-[#4A00E0]',
      bgTo: 'to-[#8E2DE2]',
      tasks: [
        'Take a 10-minute walk',
        'Listen to uplifting music',
        'Do gentle, routine tasks',
        'Practice self-care'
      ]
    },
    {
      id: 'energetic',
      icon: Zap,
      mood: 'Energetic',
      bgFrom: 'from-[#4A00E0]',
      bgTo: 'to-[#8E2DE2]',
      tasks: [
        'Exercise or workout',
        'Organize your space',
        'Take on challenging projects',
        'Learn something new'
      ]
    },
    {
      id: 'neutral',
      icon: Meh,
      mood: 'Neutral',
      bgFrom: 'from-[#4A00E0]',
      bgTo: 'to-[#8E2DE2]',
      tasks: [
        'Continue planned work',
        'Review and organize',
        'Catch up on emails',
        'Plan your day'
      ]
    },
    {
      id: 'anxious',
      icon: Heart,
      mood: 'Anxious',
      bgFrom: 'from-[#4A00E0]',
      bgTo: 'to-[#8E2DE2]',
      tasks: [
        'Practice deep breathing',
        'Do simple, repetitive tasks',
        'Take breaks often',
        'Write in a journal'
      ]
    },
    {
      id: 'focused',
      icon: Brain,
      mood: 'Focused',
      bgFrom: 'from-[#4A00E0]',
      bgTo: 'to-[#8E2DE2]',
      tasks: [
        'Deep work sessions',
        'Solve complex problems',
        'Write or research',
        'Code or analyze'
      ]
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
            Mood-to-Task <span className="text-[#8E2DE2]">Intelligence</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover how JoyPulse matches your emotional state with the perfect productivity strategies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {moodCards.map((card) => {
            const Icon = card.icon;
            const isHovered = hoveredMood === card.id;
            
            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredMood(card.id)}
                onMouseLeave={() => setHoveredMood(null)}
                className={`group relative bg-black rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden ${
                  isHovered ? 'scale-105' : ''
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.bgFrom} ${card.bgTo} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative p-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 bg-gradient-to-br ${card.bgFrom} ${card.bgTo} transition-all duration-300 ${
                    isHovered ? 'scale-110 animate-pulse' : ''
                  }`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
                    {card.mood}
                  </h3>

                  <div className="space-y-3">
                    {card.tasks.map((task, index) => (
                      <div 
                        key={index}
                        className={`flex items-start space-x-3 transform transition-all duration-300 ${
                          isHovered ? 'translate-x-2' : ''
                        }`}
                        style={{ transitionDelay: `${index * 0.1}s` }}
                      >
                        <div className={`w-2 h-2 rounded-full mt-2 bg-gradient-to-r ${card.bgFrom} ${card.bgTo} flex-shrink-0`}></div>
                        <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                          {task}
                        </p>
                      </div>
                    ))}
                  </div>

                  {isHovered && (
                    <div className={`absolute -inset-1 bg-gradient-to-r ${card.bgFrom} ${card.bgTo} rounded-2xl blur opacity-20 -z-10 animate-pulse`}></div>
                  )}
                </div>

                <div className={`h-1 bg-gradient-to-r ${card.bgFrom} ${card.bgTo} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
              </div>
            );
          })}
        </div>

        <div className="relative mt-16">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 w-4 h-4 bg-[#8E2DE2] rounded-full opacity-30 animate-bounce" style={{animationDelay: '0s'}}></div>
            <div className="absolute top-20 right-20 w-3 h-3 bg-[#4A00E0] rounded-full opacity-40 animate-bounce" style={{animationDelay: '1s'}}></div>
            <div className="absolute bottom-10 left-1/3 w-5 h-5 bg-[#8E2DE2] rounded-full opacity-25 animate-bounce" style={{animationDelay: '2s'}}></div>
            <div className="absolute bottom-20 right-1/4 w-2 h-2 bg-[#4A00E0] rounded-full opacity-35 animate-bounce" style={{animationDelay: '0.5s'}}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoodMapping;
