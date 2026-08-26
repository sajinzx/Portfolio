import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import CinematicEnvironment from './CinematicEnvironment';

const SceneCanvas = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: '#050404' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <Suspense fallback={null}>
          <CinematicEnvironment />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default SceneCanvas;
