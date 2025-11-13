import { create } from 'zustand';
import {
  Equation,
  Parameter,
  GraphBounds,
  GraphSettings,
  DEFAULT_GRAPH_BOUNDS,
  DEFAULT_GRAPH_SETTINGS,
  NEON_COLORS,
  AIMessage,
} from '@/types';

interface GraphState {
  // Equations
  equations: Equation[];
  addEquation: (equation: Omit<Equation, 'id'>) => void;
  updateEquation: (id: string, updates: Partial<Equation>) => void;
  deleteEquation: (id: string) => void;
  toggleEquationVisibility: (id: string) => void;

  // Parameters
  parameters: Parameter[];
  addParameter: (parameter: Omit<Parameter, 'id'>) => void;
  updateParameter: (id: string, updates: Partial<Parameter>) => void;
  deleteParameter: (id: string) => void;

  // Graph Settings
  bounds: GraphBounds;
  updateBounds: (bounds: Partial<GraphBounds>) => void;
  settings: GraphSettings;
  updateSettings: (settings: Partial<GraphSettings>) => void;

  // AI Copilot
  aiMessages: AIMessage[];
  addAIMessage: (message: Omit<AIMessage, 'id' | 'timestamp'>) => void;
  clearAIMessages: () => void;
  aiCopilotOpen: boolean;
  toggleAICopilot: () => void;

  // UI State
  leftPanelWidth: number;
  setLeftPanelWidth: (width: number) => void;
}

let equationCounter = 0;
let parameterCounter = 0;
let messageCounter = 0;

export const useGraphStore = create<GraphState>((set) => ({
  // Equations
  equations: [
    {
      id: 'eq-0',
      type: 'explicit',
      expression: 'sin(sqrt(x^2 + y^2))',
      color: NEON_COLORS[0],
      visible: true,
      opacity: 0.9,
      coordinateSystem: 'cartesian',
      expanded: false,
    },
  ],
  addEquation: (equation) =>
    set((state) => ({
      equations: [
        ...state.equations,
        {
          ...equation,
          id: `eq-${++equationCounter}`,
          color: equation.color || NEON_COLORS[state.equations.length % NEON_COLORS.length],
        },
      ],
    })),
  updateEquation: (id, updates) =>
    set((state) => ({
      equations: state.equations.map((eq) =>
        eq.id === id ? { ...eq, ...updates } : eq
      ),
    })),
  deleteEquation: (id) =>
    set((state) => ({
      equations: state.equations.filter((eq) => eq.id !== id),
    })),
  toggleEquationVisibility: (id) =>
    set((state) => ({
      equations: state.equations.map((eq) =>
        eq.id === id ? { ...eq, visible: !eq.visible } : eq
      ),
    })),

  // Parameters
  parameters: [],
  addParameter: (parameter) =>
    set((state) => ({
      parameters: [
        ...state.parameters,
        { ...parameter, id: `param-${++parameterCounter}` },
      ],
    })),
  updateParameter: (id, updates) =>
    set((state) => ({
      parameters: state.parameters.map((param) =>
        param.id === id ? { ...param, ...updates } : param
      ),
    })),
  deleteParameter: (id) =>
    set((state) => ({
      parameters: state.parameters.filter((param) => param.id !== id),
    })),

  // Graph Settings
  bounds: DEFAULT_GRAPH_BOUNDS,
  updateBounds: (bounds) =>
    set((state) => ({
      bounds: { ...state.bounds, ...bounds },
    })),
  settings: DEFAULT_GRAPH_SETTINGS,
  updateSettings: (settings) =>
    set((state) => ({
      settings: { ...state.settings, ...settings },
    })),

  // AI Copilot
  aiMessages: [],
  addAIMessage: (message) =>
    set((state) => ({
      aiMessages: [
        ...state.aiMessages,
        {
          ...message,
          id: `msg-${++messageCounter}`,
          timestamp: Date.now(),
        },
      ],
    })),
  clearAIMessages: () => set({ aiMessages: [] }),
  aiCopilotOpen: false,
  toggleAICopilot: () => set((state) => ({ aiCopilotOpen: !state.aiCopilotOpen })),

  // UI State
  leftPanelWidth: 380,
  setLeftPanelWidth: (width) => set({ leftPanelWidth: width }),
}));
