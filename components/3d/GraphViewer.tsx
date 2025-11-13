'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, PerspectiveCamera } from '@react-three/drei';
import { useGraphStore } from '@/store/useGraphStore';
import { GraphScene } from './GraphScene';
import { LoadingSpinner } from './LoadingSpinner';

export function GraphViewer() {
  const settings = useGraphStore((state) => state.settings);

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows={settings.shadows}
        dpr={[1, 2]}
        gl={{
          antialias: settings.antialias,
          alpha: true,
        }}
      >
        <PerspectiveCamera makeDefault position={[10, 10, 10]} fov={50} />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow={settings.shadows}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d9ff" />
        <pointLight position={[10, -10, 10]} intensity={0.5} color="#a855f7" />

        {/* Grid */}
        {settings.showGrid && (
          <>
            <Grid
              args={[20, 20]}
              cellSize={1}
              cellThickness={0.5}
              cellColor="#00d9ff"
              sectionSize={5}
              sectionThickness={1}
              sectionColor="#a855f7"
              fadeDistance={50}
              fadeStrength={1}
              followCamera={false}
              infiniteGrid={false}
            />
          </>
        )}

        {/* Graph Content */}
        <Suspense fallback={null}>
          <GraphScene />
        </Suspense>

        {/* Camera Controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
          panSpeed={0.5}
          minDistance={5}
          maxDistance={50}
        />
      </Canvas>

      {/* Loading Overlay */}
      <Suspense fallback={<LoadingSpinner />}>
        <div />
      </Suspense>

      {/* Info Overlay */}
      <div className="absolute bottom-4 right-4 glass rounded-lg px-4 py-2 text-xs font-mono text-foreground-muted">
        <div className="space-y-1">
          <div>
            <span className="text-neon-cyan">Rotate:</span> Left Drag
          </div>
          <div>
            <span className="text-neon-cyan">Pan:</span> Right Drag
          </div>
          <div>
            <span className="text-neon-cyan">Zoom:</span> Scroll
          </div>
        </div>
      </div>
    </div>
  );
}
