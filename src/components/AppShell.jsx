import React from 'react';
import { Header } from './Header';
import { FloatingElements } from './FloatingElements';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen cosmic-bg relative overflow-hidden">
      <FloatingElements />
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-6xl">
          {children}
        </main>
      </div>
    </div>
  );
}