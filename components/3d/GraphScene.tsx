'use client';

import React, { useMemo } from 'react';
import { useGraphStore } from '@/store/useGraphStore';
import { Surface } from './Surface';
import { Axes } from './Axes';

export function GraphScene() {
  const equations = useGraphStore((state) => state.equations);
  const settings = useGraphStore((state) => state.settings);
  const bounds = useGraphStore((state) => state.bounds);
  const parameters = useGraphStore((state) => state.parameters);

  const visibleEquations = useMemo(
    () => equations.filter((eq) => eq.visible && eq.expression.trim()),
    [equations]
  );

  return (
    <>
      {/* Axes */}
      {settings.showAxes && <Axes bounds={bounds} />}

      {/* Surfaces */}
      {visibleEquations.map((equation) => (
        <Surface
          key={equation.id}
          equation={equation}
          bounds={bounds}
          resolution={settings.resolution}
          parameters={parameters}
          wireframe={settings.wireframeMode}
        />
      ))}
    </>
  );
}
