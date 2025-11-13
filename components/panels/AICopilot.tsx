'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGraphStore } from '@/store/useGraphStore';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { X, Send, Sparkles, Zap } from 'lucide-react';

export function AICopilot() {
  const aiMessages = useGraphStore((state) => state.aiMessages);
  const addAIMessage = useGraphStore((state) => state.addAIMessage);
  const toggleAICopilot = useGraphStore((state) => state.toggleAICopilot);

  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [aiMessages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    addAIMessage({
      role: 'user',
      content: input,
    });

    setInput('');
    setIsThinking(true);

    // Simulate AI response (replace with actual AI integration later)
    setTimeout(() => {
      addAIMessage({
        role: 'assistant',
        content: getSimulatedResponse(input),
      });
      setIsThinking(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Simulated responses (replace with actual AI later)
  const getSimulatedResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    if (input.includes('saddle')) {
      return "Great choice! A saddle point is a hyperbolic paraboloid. Try this equation: **z = x² - y²**. This creates a surface that curves up in one direction and down in another, resembling a saddle. The point (0,0,0) is a saddle point - it's a critical point that's neither a maximum nor minimum.";
    }

    if (input.includes('ripple') || input.includes('wave')) {
      return "I'll create a beautiful ripple effect! Try: **z = sin(sqrt(x² + y²))**. This creates concentric circular waves emanating from the origin. You can also multiply by 1/sqrt(x²+y²+0.1) to add amplitude decay.";
    }

    if (input.includes('sphere') || input.includes('ball')) {
      return "To create a sphere, use the implicit form: **x² + y² + z² = r²** where r is the radius. For a unit sphere, use r=1. You can also try an ellipsoid with different coefficients!";
    }

    return "I'm your AI math copilot! I can help you:\n\n• Suggest equations for shapes and surfaces\n• Explain mathematical concepts visually\n• Debug equation errors\n• Recommend viewing angles\n• Guide you through calculus topics\n\nTry asking me to 'show a saddle point' or 'explain partial derivatives'!";
  };

  const suggestions = [
    'Show me a saddle point',
    'Create a ripple effect',
    'Graph a sphere',
    'Explain partial derivatives',
  ];

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-16 bottom-0 w-96 glass-strong border-l border-neon-purple/30 flex flex-col z-40"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-neon-purple/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center glow-purple">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">AI Copilot</h2>
            <p className="text-xs text-foreground-muted">Your math assistant</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleAICopilot}
          className="h-8 w-8"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {aiMessages.length === 0 && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center glow-purple mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Welcome to AI Copilot!</h3>
              <p className="text-sm text-foreground-muted">
                Ask me anything about 3D graphing, equations, or calculus
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-foreground-muted font-semibold">
                Try these:
              </p>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="w-full text-left px-3 py-2 rounded-lg glass hover:glass-strong text-sm transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {aiMessages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-neon-cyan text-background'
                  : 'glass'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
          </motion.div>
        ))}

        {isThinking && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="glass rounded-lg px-4 py-2">
              <div className="flex gap-1">
                <motion.div
                  className="w-2 h-2 rounded-full bg-neon-purple"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-neon-purple"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-neon-purple"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-neon-purple/20">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1"
            disabled={isThinking}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
            className="gap-2"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
