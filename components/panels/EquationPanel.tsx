'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGraphStore } from '@/store/useGraphStore';
import { EquationItem } from './EquationItem';
import { Button } from '../ui/button';
import { Plus, Settings2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function EquationPanel() {
  const equations = useGraphStore((state) => state.equations);
  const addEquation = useGraphStore((state) => state.addEquation);
  const parameters = useGraphStore((state) => state.parameters);

  const handleAddEquation = () => {
    addEquation({
      type: 'explicit',
      expression: '',
      color: '',
      visible: true,
      opacity: 0.9,
      coordinateSystem: 'cartesian',
      expanded: true,
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Panel Header */}
      <div className="px-4 py-3 border-b border-neon-cyan/20">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neon-cyan glow-cyan animate-pulse" />
          Equations
        </h2>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="equations" className="flex-1 flex flex-col overflow-hidden">
        <div className="px-4 pt-3">
          <TabsList className="w-full">
            <TabsTrigger value="equations" className="flex-1">
              Equations
            </TabsTrigger>
            <TabsTrigger value="parameters" className="flex-1">
              Parameters
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex-1">
              <Settings2 className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Equations Tab */}
        <TabsContent value="equations" className="flex-1 overflow-hidden flex flex-col px-4">
          <div className="flex-1 overflow-y-auto space-y-3 py-4 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {equations.map((equation, index) => (
                <motion.div
                  key={equation.id}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                >
                  <EquationItem equation={equation} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>

            {equations.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 text-foreground-muted"
              >
                <p className="text-sm mb-4">No equations yet</p>
                <p className="text-xs">Click the button below to add your first equation</p>
              </motion.div>
            )}
          </div>

          <div className="py-4 border-t border-neon-cyan/20">
            <Button
              onClick={handleAddEquation}
              className="w-full gap-2"
              variant="outline"
            >
              <Plus className="w-4 h-4" />
              Add Equation
            </Button>
          </div>
        </TabsContent>

        {/* Parameters Tab */}
        <TabsContent value="parameters" className="flex-1 overflow-hidden px-4">
          <div className="py-8 text-center text-foreground-muted">
            <p className="text-sm">Parameter controls coming soon</p>
            <p className="text-xs mt-2">Add variables like a, b, c to your equations</p>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="flex-1 overflow-hidden px-4">
          <div className="py-8 text-center text-foreground-muted">
            <p className="text-sm">Graph settings coming soon</p>
            <p className="text-xs mt-2">Customize grid, axes, and rendering options</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
