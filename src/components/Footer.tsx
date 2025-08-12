import React from 'react';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Manashwi-Amberi', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/manashwi-amberi-2101a432a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:manashwiamberi27@gmail.com', label: 'Email' }
  ];



  return (
    <footer className="bg-gradient-to-br from-[#2a005c] to-[#3b007a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white animate-pulse" />
              </div>
              <h3 className="text-3xl font-bold" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>
                Joy<span className="text-[#8E2DE2]">Pulse</span>
              </h3>
            </div>

            <p className="text-gray-300 mb-6 leading-relaxed">
              An AI-powered productivity assistant that understands your emotions and suggests 
              the perfect tasks to match your mood, helping you work smarter and feel better.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    className="w-12 h-12 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-all duration-300 transform hover:scale-110 group"
                  >
                    <Icon className="w-5 h-5 group-hover:text-[#8E2DE2] transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>



          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-6" style={{ fontFamily: 'Athiti, Arial, sans-serif' }}>Get in Touch</h4>
            <div className="space-y-4">
              <p className="text-gray-300">
                Have questions or feedback? I'd love to hear from you!
              </p>
              <a
                href="mailto:manashwiamberi27@gmail.com"
                className="bg-gradient-to-r from-[#4A00E0] to-[#8E2DE2] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg block text-center"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-center md:text-left">
              © 2025 JoyPulse.  {' '}
              <span className="text-[#8E2DE2] font-semibold">Manashwi Amberi </span><Heart className="w-4 h-4 inline text-red-400 animate-pulse" />
            </p>
            
            
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-10 left-10 w-3 h-3 bg-[#4A00E0] rounded-full opacity-30 animate-bounce" style={{animationDelay: '0s'}}></div>
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-[#8E2DE2] rounded-full opacity-40 animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-5 left-1/3 w-4 h-4 bg-purple-400 rounded-full opacity-25 animate-bounce" style={{animationDelay: '2s'}}></div>
      </div>
    </footer>
  );
};

export default Footer;
