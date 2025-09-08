import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Scale, Shield } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-purple-700/30 bg-purple-900/20 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">Righteous</h1>
              <p className="text-sm text-text-secondary">Your legal rights guide</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-text-secondary">
              <Shield className="w-4 h-4" />
              <span>Secure & Private</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}