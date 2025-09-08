import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';

const rightsData = [
  {
    id: 1,
    title: "Miranda Rights",
    category: "Police Encounters",
    shortDescription: "Your right to remain silent during police questioning",
    detailedContent: "You have the right to remain silent. Anything you say can and will be used against you in a court of law. You have the right to an attorney. If you cannot afford an attorney, one will be provided for you.",
    keywords: ["miranda", "police", "arrest", "silence", "attorney"]
  },
  {
    id: 2,
    title: "Search and Seizure Rights",
    category: "Police Encounters", 
    shortDescription: "Protection against unreasonable searches",
    detailedContent: "The Fourth Amendment protects you from unreasonable searches and seizures. Police generally need a warrant, probable cause, or your consent to search you or your property.",
    keywords: ["search", "seizure", "warrant", "fourth amendment", "police"]
  },
  {
    id: 3,
    title: "Tenant Rights",
    category: "Housing",
    shortDescription: "Basic protections for renters",
    detailedContent: "Tenants have rights to habitable living conditions, proper notice before eviction, return of security deposits, and protection from discrimination.",
    keywords: ["tenant", "landlord", "eviction", "housing", "rent", "deposit"]
  },
  {
    id: 4,
    title: "Workplace Discrimination",
    category: "Employment",
    shortDescription: "Protection from unfair treatment at work",
    detailedContent: "Federal law prohibits discrimination based on race, color, religion, sex, national origin, age, disability, or genetic information in employment decisions.",
    keywords: ["discrimination", "workplace", "employment", "harassment", "civil rights"]
  },
  {
    id: 5,
    title: "Consumer Protection",
    category: "Consumer Rights",
    shortDescription: "Rights when purchasing goods and services",
    detailedContent: "Consumers have rights to accurate information, fair pricing, refunds for defective products, and protection from fraudulent practices.",
    keywords: ["consumer", "fraud", "warranty", "refund", "purchase", "scam"]
  }
];

export function RightsDatabase({ query, onBack }) {
  const [filteredRights, setFilteredRights] = useState(rightsData);
  const [selectedRight, setSelectedRight] = useState(null);

  useEffect(() => {
    if (query) {
      const filtered = rightsData.filter(right =>
        right.keywords.some(keyword => 
          keyword.toLowerCase().includes(query.toLowerCase())
        ) ||
        right.title.toLowerCase().includes(query.toLowerCase()) ||
        right.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
        right.category.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredRights(filtered);
    } else {
      setFilteredRights(rightsData);
    }
  }, [query]);

  if (selectedRight) {
    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedRight(null)}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to search results</span>
        </button>

        <div className="glass-card rounded-lg p-8">
          <div className="mb-6">
            <span className="text-sm text-purple-400 bg-purple-500/20 px-3 py-1 rounded-full">
              {selectedRight.category}
            </span>
            <h1 className="text-3xl font-bold mt-4 mb-4 gradient-text">
              {selectedRight.title}
            </h1>
            <p className="text-lg text-text-secondary">
              {selectedRight.shortDescription}
            </p>
          </div>

          <div className="prose prose-invert max-w-none">
            <h3 className="text-xl font-semibold mb-4 text-text-primary">Details</h3>
            <p className="text-text-primary leading-relaxed text-lg">
              {selectedRight.detailedContent}
            </p>
          </div>

          <div className="mt-8 p-4 bg-purple-900/30 rounded-lg border border-purple-700/30">
            <p className="text-sm text-text-secondary">
              <strong>Disclaimer:</strong> This information is for educational purposes only and does not constitute legal advice. 
              Consult with a qualified attorney for specific legal situations.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to home</span>
        </button>
        
        <div className="text-text-secondary">
          {filteredRights.length} rights found
          {query && (
            <span className="ml-2">
              for "<span className="text-purple-400">{query}</span>"
            </span>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {filteredRights.length === 0 ? (
          <div className="glass-card rounded-lg p-8 text-center">
            <BookOpen className="w-16 h-16 text-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No results found</h3>
            <p className="text-text-secondary">
              Try searching for terms like "police", "landlord", "workplace", or "consumer"
            </p>
          </div>
        ) : (
          filteredRights.map((right) => (
            <div
              key={right.id}
              onClick={() => setSelectedRight(right)}
              className="glass-card rounded-lg p-6 hover:shadow-glow transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <span className="text-sm text-purple-400 bg-purple-500/20 px-3 py-1 rounded-full">
                    {right.category}
                  </span>
                  <h3 className="text-xl font-semibold mt-3 mb-2 group-hover:gradient-text transition-all duration-300">
                    {right.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {right.shortDescription}
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-text-secondary group-hover:text-purple-400 transition-colors flex-shrink-0 ml-4" />
              </div>

              <div className="flex flex-wrap gap-2">
                {right.keywords.slice(0, 4).map((keyword) => (
                  <span
                    key={keyword}
                    className="text-xs text-text-secondary bg-surface px-2 py-1 rounded border border-purple-700/30"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}