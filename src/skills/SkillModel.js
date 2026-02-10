import React, { useState, useMemo, useEffect } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { TextureLoader } from "three";

import objUrl from "../assets/source/RP-0002.obj";
import mtlUrl from "../assets/source/RP-0002.mtl";
import textureUrl from "../assets/source/RP-0002.png";

const Model = () => {
  const materials = useLoader(MTLLoader, mtlUrl);
  const texture = useLoader(TextureLoader, textureUrl);
  const obj = useLoader(
    OBJLoader,
    objUrl,
    useMemo(
      () => (loader) => {
        materials.preload();
        loader.setMaterials(materials);
      },
      [materials]
    )
  );

  obj.traverse((child) => {
    if (child.isMesh && child.material) {
      child.material.map = texture;
      child.material.needsUpdate = true;
    }
  });

  return <primitive object={obj} scale={1.2} position={[0, 0, 0]} />;
};

const SkillModel = () => {
  const [autoRotate, setAutoRotate] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) || 
               testCanvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false });
    
    if (!gl) {
      setWebGLSupported(false);
      console.warn('WebGL not supported, using fallback image');
    }
  }, []);

  if (!webGLSupported) {
    return (
      <div className="skill-icon-model">
        <img src={textureUrl} alt="3D model" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>
    );
  }

  return (
    <div
      className="skill-icon-model"
      onPointerDown={() => setAutoRotate(true)}
      onPointerUp={() => setAutoRotate(false)}
      onPointerLeave={() => setAutoRotate(false)}
    >
      <Canvas
        className="skill-icon-canvas"
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ 
          alpha: true, 
          antialias: true,
          failIfMajorPerformanceCaveat: false
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={4} />
        <hemisphereLight intensity={5} groundColor="#666" />
        <directionalLight position={[2, 2, 2]} intensity={10} />
        <directionalLight position={[-2, 1, 1]} intensity={1.6} />
        <directionalLight position={[0, 0, 3]} intensity={1.8} />
        <Model />
        <OrbitControls enablePan={false} enableZoom={false} autoRotate={autoRotate} autoRotateSpeed={2} />
      </Canvas>
    </div>
  );
};

export default SkillModel;
