import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';

export function SearchInterface({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="text-center mb-12">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text">
          Righteous
        </h1>
        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Your pocket guide to legal rights, simplified. Get instant access to 
          plain-language explanations and scenario-specific guidance.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for rights, laws, or scenarios (e.g., 'landlord eviction', 'police stop')"
            className="w-full pl-12 pr-32 py-4 bg-surface/50 backdrop-blur-sm border border-purple-700/30 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
          />
          <button
            type="submit"
            disabled={!query.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-600 to-cyan-500 text-white px-6 py-2 rounded-md hover:from-purple-700 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </form>

      <div className="flex flex-wrap justify-center gap-3">
        {['Police Encounters', 'Landlord Issues', 'Workplace Rights', 'Consumer Protection'].map((tag) => (
          <button
            key={tag}
            onClick={() => onSearch(tag)}
            className="px-4 py-2 bg-purple-800/30 text-purple-300 rounded-full text-sm hover:bg-purple-700/40 transition-colors duration-200 border border-purple-700/30"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}