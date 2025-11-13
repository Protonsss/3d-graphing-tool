'use client';

import React, { useMemo } from 'react';
import { Text, Line } from '@react-three/drei';
import { GraphBounds } from '@/types';
import * as THREE from 'three';

interface AxesProps {
  bounds: GraphBounds;
}

export function Axes({ bounds }: AxesProps) {
  const { xMin, xMax, yMin, yMax, zMin, zMax } = bounds;

  return (
    <group>
      {/* X Axis - Cyan */}
      <Line
        points={[
          [xMin, 0, 0],
          [xMax, 0, 0],
        ]}
        color="#00d9ff"
        lineWidth={2}
      />
      <Text
        position={[xMax + 1, 0, 0]}
        fontSize={0.5}
        color="#00d9ff"
        anchorX="center"
        anchorY="middle"
      >
        X
      </Text>

      {/* Y Axis - Purple */}
      <Line
        points={[
          [0, 0, -yMin],
          [0, 0, -yMax],
        ]}
        color="#a855f7"
        lineWidth={2}
      />
      <Text
        position={[0, 0, -yMax - 1]}
        fontSize={0.5}
        color="#a855f7"
        anchorX="center"
        anchorY="middle"
      >
        Y
      </Text>

      {/* Z Axis - Green */}
      <Line
        points={[
          [0, zMin, 0],
          [0, zMax, 0],
        ]}
        color="#22c55e"
        lineWidth={2}
      />
      <Text
        position={[0, zMax + 1, 0]}
        fontSize={0.5}
        color="#22c55e"
        anchorX="center"
        anchorY="middle"
      >
        Z
      </Text>

      {/* Origin Marker */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
