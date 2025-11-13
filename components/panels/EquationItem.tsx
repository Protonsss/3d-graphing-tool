'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGraphStore } from '@/store/useGraphStore';
import { Equation } from '@/types';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import {
  Eye,
  EyeOff,
  Trash2,
  ChevronDown,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { validateExpression } from '@/lib/mathUtils';
import { debounce } from '@/lib/utils';

interface EquationItemProps {
  equation: Equation;
  index: number;
}

const COLOR_PRESETS = [
  '#00d9ff',
  '#a855f7',
  '#22c55e',
  '#3b82f6',
  '#ec4899',
  '#f97316',
  '#eab308',
  '#14b8a6',
];

export function EquationItem({ equation, index }: EquationItemProps) {
  const updateEquation = useGraphStore((state) => state.updateEquation);
  const deleteEquation = useGraphStore((state) => state.deleteEquation);
  const toggleEquationVisibility = useGraphStore(
    (state) => state.toggleEquationVisibility
  );

  const [localExpression, setLocalExpression] = useState(equation.expression);
  const [error, setError] = useState<string | undefined>(equation.error);

  // Validate expression with debounce
  const validateAndUpdate = debounce((expr: string) => {
    if (!expr.trim()) {
      setError(undefined);
      updateEquation(equation.id, { expression: expr, error: undefined });
      return;
    }

    const validation = validateExpression(expr);
    if (validation.valid) {
      setError(undefined);
      updateEquation(equation.id, { expression: expr, error: undefined });
    } else {
      setError(validation.error);
      updateEquation(equation.id, { expression: expr, error: validation.error });
    }
  }, 500);

  const handleExpressionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newExpr = e.target.value;
    setLocalExpression(newExpr);
    validateAndUpdate(newExpr);
  };

  const handleColorChange = (color: string) => {
    updateEquation(equation.id, { color });
  };

  const handleDelete = () => {
    deleteEquation(equation.id);
  };

  const handleToggleExpanded = () => {
    updateEquation(equation.id, { expanded: !equation.expanded });
  };

  return (
    <motion.div
      className="glass rounded-lg p-3 space-y-3 border-l-2"
      style={{ borderLeftColor: equation.color }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleToggleExpanded}
          className="text-foreground-muted hover:text-foreground transition-colors"
        >
          {equation.expanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>

        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs font-mono text-foreground-muted">
            {equation.type === 'explicit' ? 'z =' : 'f(x,y,z) ='}
          </span>
          <Input
            value={localExpression}
            onChange={handleExpressionChange}
            placeholder="Enter equation (e.g., sin(x) * cos(y))"
            className="flex-1 h-8 text-xs"
          />
        </div>

        <Switch
          checked={equation.visible}
          onCheckedChange={() => toggleEquationVisibility(equation.id)}
        />

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleDelete}
        >
          <Trash2 className="w-3.5 h-3.5 text-red-400" />
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-start gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded p-2"
        >
          <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      {/* Expanded Options */}
      {equation.expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-3 pt-2 border-t border-neon-cyan/10"
        >
          {/* Color Picker */}
          <div>
            <label className="text-xs text-foreground-muted mb-2 block">
              Color
            </label>
            <div className="flex gap-2 flex-wrap">
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorChange(color)}
                  className="w-7 h-7 rounded-full border-2 transition-all hover:scale-110"
                  style={{
                    backgroundColor: color,
                    borderColor:
                      equation.color === color ? '#ffffff' : 'transparent',
                    boxShadow:
                      equation.color === color
                        ? `0 0 10px ${color}`
                        : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Equation Type */}
          <div>
            <label className="text-xs text-foreground-muted mb-2 block">
              Type
            </label>
            <div className="flex gap-2">
              <Button
                variant={equation.type === 'explicit' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs h-7"
                onClick={() => updateEquation(equation.id, { type: 'explicit' })}
              >
                Explicit
              </Button>
              <Button
                variant={equation.type === 'parametric' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs h-7"
                onClick={() => updateEquation(equation.id, { type: 'parametric' })}
              >
                Parametric
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
