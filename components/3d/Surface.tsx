'use client';

import React, { useMemo, useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';
import { Equation, GraphBounds, Parameter } from '@/types';
import { generateSurfacePoints } from '@/lib/mathUtils';
import * as THREE from 'three';

interface SurfaceProps {
  equation: Equation;
  bounds: GraphBounds;
  resolution: number;
  parameters: Parameter[];
  wireframe: boolean;
}

export function Surface({
  equation,
  bounds,
  resolution,
  parameters,
  wireframe,
}: SurfaceProps) {
  const meshRef = useRef<Mesh>(null);

  const geometry = useMemo(() => {
    if (!equation.expression.trim()) return null;

    const points = generateSurfacePoints(
      equation.expression,
      bounds,
      resolution,
      parameters
    );

    if (points.length === 0) return null;

    // Create geometry from points
    const geometry = new THREE.BufferGeometry();

    // Create vertices and indices for the mesh
    const vertices: number[] = [];
    const indices: number[] = [];
    const colors: number[] = [];

    const { xMin, xMax, yMin, yMax } = bounds;
    const xStep = (xMax - xMin) / resolution;
    const yStep = (yMax - yMin) / resolution;

    // Create vertex grid
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const idx = i * (resolution + 1) + j;
        if (idx < points.length) {
          const point = points[idx];
          vertices.push(point.x, point.z, -point.y); // Note: Three.js uses Y-up

          // Color based on height
          const color = new THREE.Color(equation.color);
          colors.push(color.r, color.g, color.b);
        }
      }
    }

    // Create faces
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const a = i * (resolution + 1) + j;
        const b = a + 1;
        const c = a + (resolution + 1);
        const d = c + 1;

        // Two triangles per quad
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(vertices, 3)
    );
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return geometry;
  }, [equation.expression, bounds, resolution, parameters, equation.color]);

  // Animate on frame if needed
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle animation could go here
    }
  });

  if (!geometry) return null;

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color={equation.color}
        wireframe={wireframe}
        opacity={equation.opacity}
        transparent={equation.opacity < 1}
        side={THREE.DoubleSide}
        vertexColors={false}
        emissive={equation.color}
        emissiveIntensity={0.2}
        metalness={0.3}
        roughness={0.7}
      />
    </mesh>
  );
}
