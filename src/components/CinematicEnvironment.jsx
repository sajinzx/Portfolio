import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { CONFIG } from '../config/data';

const CinematicEnvironment = () => {
  const { width, height } = useThree((state) => state.viewport);
  
  const bgRef = useRef();
  
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load Textures
  const bgTexture = useTexture(CONFIG.assets.officeBackground);

  useFrame((state) => {
    // Parallax on mouse move
    const mouseX = (state.pointer.x * width) / 100;
    const mouseY = (state.pointer.y * height) / 100;

    // Scroll progress (0 to 1)
    const scrollY = scrollRef.current;

    // Camera movement based on scroll
    // Start far back, move closer to the desk and terminal as user scrolls down
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 15 - scrollY * 10, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -scrollY * 2, 0.05);
    
    // Slight parallax for background
    if (bgRef.current) {
      bgRef.current.position.x = THREE.MathUtils.lerp(bgRef.current.position.x, mouseX * 0.5, 0.05);
      bgRef.current.position.y = THREE.MathUtils.lerp(bgRef.current.position.y, mouseY * 0.5, 0.05);
    }
  });

  return (
    <group>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 5]} intensity={1} color="#ffddaa" />
      
      {/* Background Room */}
      <mesh ref={bgRef} position={[0, 0, -10]} scale={[width * 2, height * 2, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={bgTexture} depthWrite={false} color="#cccccc" />
      </mesh>
    </group>
  );
};

export default CinematicEnvironment;
