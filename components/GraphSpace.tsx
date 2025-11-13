'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGraphStore } from '@/store/useGraphStore';
import { EquationPanel } from './panels/EquationPanel';
import { GraphViewer } from './3d/GraphViewer';
import { AICopilot } from './panels/AICopilot';
import { Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export function GraphSpace() {
  const leftPanelWidth = useGraphStore((state) => state.leftPanelWidth);
  const setLeftPanelWidth = useGraphStore((state) => state.setLeftPanelWidth);
  const aiCopilotOpen = useGraphStore((state) => state.aiCopilotOpen);
  const toggleAICopilot = useGraphStore((state) => state.toggleAICopilot);

  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      const newWidth = e.clientX;
      if (newWidth >= 300 && newWidth <= 600) {
        setLeftPanelWidth(newWidth);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className="h-screen w-screen bg-background overflow-hidden relative">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="absolute top-0 left-0 right-0 z-50 h-16 glass-strong border-b border-neon-cyan/20"
      >
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple glow-cyan" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan bg-clip-text text-transparent animate-pulse">
              GraphSpace
            </h1>
            <span className="text-xs text-foreground-muted font-mono">v1.0.0</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={toggleAICopilot}
            >
              <Sparkles className="w-4 h-4" />
              AI Copilot
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="pt-16 h-full flex">
        {/* Left Panel - Equation Input */}
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          style={{ width: leftPanelWidth }}
          className="h-full glass border-r border-neon-cyan/20 relative overflow-hidden"
        >
          <EquationPanel />
        </motion.div>

        {/* Resizer */}
        <div
          onMouseDown={handleMouseDown}
          className={`w-1 h-full cursor-col-resize relative group ${
            isDragging ? 'bg-neon-cyan' : 'bg-neon-cyan/20 hover:bg-neon-cyan/50'
          } transition-colors`}
        >
          <div className="absolute inset-0 w-4 -left-2" />
        </div>

        {/* Right Panel - 3D Visualization */}
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="flex-1 h-full relative"
        >
          <GraphViewer />
        </motion.div>
      </div>

      {/* AI Copilot Panel */}
      {aiCopilotOpen && <AICopilot />}

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
