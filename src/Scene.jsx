import React, { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import './styles.css'
import { Billboard, Capsule, Environment, Float, Lightformer, MeshTransmissionMaterial, Text, Grid, OrbitControls, MeshReflectorMaterial, PerspectiveCamera } from '@react-three/drei'
import { Bloom, DepthOfField, EffectComposer, HueSaturation, Vignette, Glitch } from '@react-three/postprocessing'
import CameraAnimation from './CameraAnimation'
import Effects from './Effects'
import { useSnapshot } from 'valtio'
import Model from './MouseModel'
import GradientBackground from './GradientBg'
import { state } from './store'
import Particles from './Particles'



function Scene() {
  const { selectedColor } = useSnapshot(state)
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 25 }}>

      {/* <color attach="background" args={['#222222']} /> */}
      <GradientBackground />

      {/* <OrbitControls
            onChange={(e) => {
              const pos = e.target.object.position
              console.log(pos.x, pos.y, pos.z)
            }} 
          />  */}

          {/* <OrbitControls
            onChange={(e) => {
              const pos = e.target.object.position
              const target = e.target.target
              console.log("camera position:", pos.x, pos.y, pos.z)
              console.log("camera target:", target.x, target.y, target.z)
            }}
          /> */}



      
      <Suspense fallback={null}>

          {/* <MouseModel scale={5} position={[0, 0, 0]} rotation={[0, 0, 0]} castShadow receiveShadow /> */}
          <Float speed={1} rotationIntensity={1} floatIntensity={0.1}>
            <Model transitionColor={selectedColor} scale={4} position={[0, 0, 0.18]} rotation={[0, 0, 0]} castShadow receiveShadow />
          </Float>
          
          <directionalLight
            castShadow
            position={[5, 10, 5]}
            intensity={2}
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <Environment resolution={512}>
            <Lightformer intensity={10} rotation-y={Math.PI / 2} position={[-50, 2, 0]} scale={[100, 2, 1]} />
            <Lightformer intensity={2} rotation-y={-Math.PI / 2} position={[50, 2, 0]} scale={[100, 2, 1]} />
          </Environment>

          <hemisphereLight intensity={1} />

        {/* <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0} mipmapBlur luminanceSmoothing={0.0} intensity={1} />
          <DepthOfField target={[0, 0, 13]} focalLength={0.3} bokehScale={15} height={700} />
        </EffectComposer> */}
        <Effects />
        <Particles  particlesCount={50} />

        <CameraAnimation />
      </Suspense>
    </Canvas>
  )
}

export default Scene

