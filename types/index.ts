export type EquationType = 'explicit' | 'implicit' | 'parametric' | 'vector-field';

export type CoordinateSystem = 'cartesian' | 'cylindrical' | 'spherical' | 'polar';

export interface Parameter {
  id: string;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  animating: boolean;
  animationSpeed: number;
}

export interface Equation {
  id: string;
  type: EquationType;
  expression: string;
  color: string;
  visible: boolean;
  opacity: number;
  coordinateSystem: CoordinateSystem;

  // For parametric equations
  parametricX?: string;
  parametricY?: string;
  parametricZ?: string;

  // For vector fields
  vectorFieldX?: string;
  vectorFieldY?: string;
  vectorFieldZ?: string;

  // UI state
  expanded: boolean;
  error?: string;
}

export interface GraphBounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  zMin: number;
  zMax: number;
}

export interface GraphSettings {
  showGrid: boolean;
  showAxes: boolean;
  showXYPlane: boolean;
  showXZPlane: boolean;
  showYZPlane: boolean;
  wireframeMode: boolean;
  resolution: number;
  quality: 'low' | 'medium' | 'high' | 'ultra';
  antialias: boolean;
  shadows: boolean;
}

export interface CameraPreset {
  name: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  equations?: Equation[];
}

export const NEON_COLORS = [
  '#00d9ff', // Cyan
  '#a855f7', // Purple
  '#22c55e', // Green
  '#3b82f6', // Blue
  '#ec4899', // Pink
  '#f97316', // Orange
  '#eab308', // Yellow
  '#14b8a6', // Teal
];

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    name: 'Isometric',
    position: [10, 10, 10],
    target: [0, 0, 0],
  },
  {
    name: 'Front',
    position: [0, 0, 15],
    target: [0, 0, 0],
  },
  {
    name: 'Top',
    position: [0, 15, 0],
    target: [0, 0, 0],
  },
  {
    name: 'Side',
    position: [15, 0, 0],
    target: [0, 0, 0],
  },
];

export const DEFAULT_GRAPH_BOUNDS: GraphBounds = {
  xMin: -10,
  xMax: 10,
  yMin: -10,
  yMax: 10,
  zMin: -10,
  zMax: 10,
};

export const DEFAULT_GRAPH_SETTINGS: GraphSettings = {
  showGrid: true,
  showAxes: true,
  showXYPlane: false,
  showXZPlane: false,
  showYZPlane: false,
  wireframeMode: false,
  resolution: 50,
  quality: 'high',
  antialias: true,
  shadows: false,
};
