import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot, User, Lock, Unlock } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function AgentChat({ scenario, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasPaid, setHasPaid] = useState(scenario?.price === 'Free');
  const messagesEndRef = useRef(null);
  const { createSession } = usePaymentContext();

  useEffect(() => {
    // Initialize with scenario context
    if (scenario) {
      setMessages([{
        id: 1,
        type: 'bot',
        content: `Hi! I'm here to help you understand your rights regarding **${scenario.title.toLowerCase()}**. ${scenario.description}${hasPaid ? '' : '\n\n🔒 *This is premium content. Please purchase to continue the conversation.*'}`
      }]);
    }
  }, [scenario, hasPaid]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setHasPaid(true);
      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'system',
        content: '✅ Payment successful! You now have full access to this scenario guidance.'
      }]);
    } catch (error) {
      console.error('Payment failed:', error);
      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'system',
        content: '❌ Payment failed. Please try again or connect your wallet.'
      }]);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !hasPaid) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Simulate AI response (replace with actual OpenAI integration)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateResponse(userMessage.content, scenario)
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        content: 'I apologize, but I encountered an error. Please try asking your question again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateResponse = (query, scenario) => {
    // Mock responses based on scenario and query
    const responses = {
      police: "During police encounters, remember these key rights:\n\n• **Right to remain silent** - You don't have to answer questions beyond basic identification\n• **Right to refuse searches** - Unless they have a warrant or probable cause\n• **Right to an attorney** - Ask for one immediately if arrested\n\nStay calm, keep your hands visible, and clearly state if you're exercising these rights.",
      housing: "For housing issues, here are your key protections:\n\n• **Notice requirements** - Landlords must provide proper notice for evictions\n• **Habitability rights** - You have the right to a safe, livable space\n• **Security deposit protections** - Specific rules govern deposit returns\n\nDocument everything in writing and know your local tenant protection laws.",
      workplace: "Your workplace rights include:\n\n• **Fair wages** - Right to minimum wage and overtime pay\n• **Safe environment** - Protection from harassment and discrimination\n• **Family leave** - Rights under FMLA and state laws\n\nFile complaints with HR first, then consider EEOC or state agencies if needed."
    };

    return responses[scenario.id] || "I understand your situation. Let me provide some general guidance based on your specific circumstances. Could you tell me more details about what happened?";
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to scenarios</span>
        </button>
        
        <div className="flex items-center space-x-2">
          {hasPaid ? (
            <div className="flex items-center space-x-2 text-green-400">
              <Unlock className="w-4 h-4" />
              <span className="text-sm">Full Access</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-yellow-400">
              <Lock className="w-4 h-4" />
              <span className="text-sm">Premium Content</span>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-cyan-500 p-4">
          <h2 className="text-xl font-semibold text-white">
            AI Legal Assistant - {scenario?.title}
          </h2>
          <p className="text-purple-100 text-sm mt-1">
            Get personalized guidance for your situation
          </p>
        </div>

        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' 
                  ? 'bg-purple-600' 
                  : message.type === 'system'
                  ? 'bg-yellow-600'
                  : 'bg-cyan-600'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              
              <div className={`flex-1 max-w-xs sm:max-w-md lg:max-w-lg ${
                message.type === 'user' ? 'text-right' : ''
              }`}>
                <div className={`p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-purple-600 text-white'
                    : message.type === 'system'
                    ? 'bg-yellow-600/20 text-yellow-300 border border-yellow-600/30'
                    : 'bg-surface text-text-primary'
                }`}>
                  <div className="text-sm leading-relaxed whitespace-pre-line">
                    {message.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-surface p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {!hasPaid && (
          <div className="p-4 border-t border-purple-700/30 bg-purple-900/20">
            <div className="text-center">
              <p className="text-text-secondary mb-3">
                Unlock personalized legal guidance for {scenario?.price}
              </p>
              <button
                onClick={handlePayment}
                className="bg-gradient-to-r from-purple-600 to-cyan-500 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-cyan-600 transition-all duration-200 font-semibold"
              >
                Purchase Access - {scenario?.price}
              </button>
            </div>
          </div>
        )}

        {hasPaid && (
          <div className="p-4 border-t border-purple-700/30">
            <div className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about your rights..."
                className="flex-1 px-4 py-2 bg-surface border border-purple-700/30 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-purple-500"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-gradient-to-r from-purple-600 to-cyan-500 text-white p-2 rounded-lg hover:from-purple-700 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}