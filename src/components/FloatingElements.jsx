import React from 'react';
import { Scale, Shield, BookOpen, Users, Gavel, FileText } from 'lucide-react';

export function FloatingElements() {
  const icons = [
    { Icon: Scale, position: 'top-10 left-10', delay: '0s' },
    { Icon: Shield, position: 'top-32 right-16', delay: '1s' },
    { Icon: BookOpen, position: 'top-64 left-32', delay: '2s' },
    { Icon: Users, position: 'bottom-32 right-10', delay: '3s' },
    { Icon: Gavel, position: 'bottom-16 left-16', delay: '4s' },
    { Icon: FileText, position: 'top-48 right-32', delay: '5s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none">
      {icons.map(({ Icon, position, delay }, index) => (
        <div
          key={index}
          className={`absolute ${position} opacity-10 floating-icon`}
          style={{ animationDelay: delay }}
        >
          <Icon className="w-8 h-8 text-purple-400" />
        </div>
      ))}
      
      {/* Cosmic orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
    </div>
  );
}