import React from 'react';
import { Code2, Database, Cpu, Zap, Shield } from 'lucide-react';

const TechStack: React.FC = () => {
  const technologies = [
    {
      category: 'AI & NLP',
      icon: Cpu,
      color: 'emerald',
      bgFrom: 'from-emerald-400',
      bgTo: 'to-emerald-600',
      items: ['Python', 'TextBlob', 'NLTK', 'spaCy', 'scikit-learn']
    },
    {
      category: 'Backend',
      icon: Database,
      color: 'blue',
      bgFrom: 'from-blue-400',
      bgTo: 'to-blue-600',
      items: ['Flask', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Redis']
    },
    {
      category: 'Frontend',
      icon: Code2,
      color: 'purple',
      bgFrom: 'from-purple-400',
      bgTo: 'to-purple-600',
      items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion']
    },
    {
      category: 'Performance',
      icon: Zap,
      color: 'yellow',
      bgFrom: 'from-yellow-400',
      bgTo: 'to-orange-500',
      items: ['Docker', 'Nginx', 'Gunicorn', 'Celery', 'AWS']
    },
    {
      category: 'Security',
      icon: Shield,
      color: 'red',
      bgFrom: 'from-red-400',
      bgTo: 'to-red-600',
      items: ['JWT', 'OAuth 2.0', 'HTTPS', 'Rate Limiting', 'Data Encryption']
    },
    {
      category: 'Development',
      icon: Database,
      color: 'indigo',
      bgFrom: 'from-indigo-400',
      bgTo: 'to-indigo-600',
      items: ['Git', 'GitHub Actions', 'Jest', 'Pytest', 'ESLint']
    }
  ];

  return (
    <></>
  );
};

export default TechStack;