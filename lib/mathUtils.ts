import { create, all } from 'mathjs';
import { GraphBounds, Parameter } from '@/types';

const math = create(all);

export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function evaluateExpression(
  expression: string,
  variables: Record<string, number>
): number | null {
  try {
    const result = math.evaluate(expression, variables);
    if (typeof result === 'number' && isFinite(result)) {
      return result;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export function generateSurfacePoints(
  expression: string,
  bounds: GraphBounds,
  resolution: number,
  parameters: Parameter[]
): Point3D[] {
  const points: Point3D[] = [];
  const { xMin, xMax, yMin, yMax } = bounds;

  // Create parameter scope
  const paramScope: Record<string, number> = {};
  parameters.forEach((param) => {
    paramScope[param.name] = param.value;
  });

  const xStep = (xMax - xMin) / resolution;
  const yStep = (yMax - yMin) / resolution;

  for (let i = 0; i <= resolution; i++) {
    const x = xMin + i * xStep;
    for (let j = 0; j <= resolution; j++) {
      const y = yMin + j * yStep;

      const z = evaluateExpression(expression, {
        ...paramScope,
        x,
        y,
      });

      if (z !== null) {
        points.push({ x, y, z });
      }
    }
  }

  return points;
}

export function generateParametricSurface(
  xExpr: string,
  yExpr: string,
  zExpr: string,
  uRange: [number, number],
  vRange: [number, number],
  resolution: number,
  parameters: Parameter[]
): Point3D[] {
  const points: Point3D[] = [];

  const paramScope: Record<string, number> = {};
  parameters.forEach((param) => {
    paramScope[param.name] = param.value;
  });

  const [uMin, uMax] = uRange;
  const [vMin, vMax] = vRange;
  const uStep = (uMax - uMin) / resolution;
  const vStep = (vMax - vMin) / resolution;

  for (let i = 0; i <= resolution; i++) {
    const u = uMin + i * uStep;
    for (let j = 0; j <= resolution; j++) {
      const v = vMin + j * vStep;

      const x = evaluateExpression(xExpr, { ...paramScope, u, v });
      const y = evaluateExpression(yExpr, { ...paramScope, u, v });
      const z = evaluateExpression(zExpr, { ...paramScope, u, v });

      if (x !== null && y !== null && z !== null) {
        points.push({ x, y, z });
      }
    }
  }

  return points;
}

export function validateExpression(expression: string): {
  valid: boolean;
  error?: string;
} {
  try {
    // Try to parse the expression
    math.parse(expression);
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Invalid expression',
    };
  }
}

export function getExpressionVariables(expression: string): string[] {
  try {
    const node = math.parse(expression);
    const variables = new Set<string>();

    node.traverse((node: any) => {
      if (node.type === 'SymbolNode') {
        // Exclude math constants and functions
        const name = node.name;
        if (
          !['pi', 'e', 'i', 'true', 'false'].includes(name) &&
          !(name in math)
        ) {
          variables.add(name);
        }
      }
    });

    return Array.from(variables);
  } catch {
    return [];
  }
}
