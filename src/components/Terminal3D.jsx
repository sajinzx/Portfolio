import React from 'react';
import { Html } from '@react-three/drei';
import Terminal from './Terminal';

const Terminal3D = ({ position, rotation, scale }) => {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Html 
        transform 
        occlude="blending" 
        style={{ width: '700px', height: '500px' }}
        distanceFactor={1.5}
      >
        <Terminal />
      </Html>
    </group>
  );
};

export default Terminal3D;
