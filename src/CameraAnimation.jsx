import { useEffect, useState } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { OrbitControls } from '@react-three/drei'

export default function CameraAnimation() {
  const { camera } = useThree()
  const cameraTarget = new THREE.Vector3(0, 0, 0)
  const [scroll, setScroll] = useState(0)

  // 🔹 Kamera position & target massivlari
  const sections = [
    {
      position: new THREE.Vector3(0.346, 3.864, 0.095),
      target: new THREE.Vector3(0.337, -1, 0.222),
    },
    {
      position: new THREE.Vector3(2.337, 0.613, 0.306),
      target: new THREE.Vector3(-0.034, 0.218, -0.009),
    },
    {
      position: new THREE.Vector3(-0.191, 5.064, -0.228),
      target: new THREE.Vector3(-0.248, 0.026, 0.248),
    },
    {
      position: new THREE.Vector3(-2.688, 0.552, -0.077),
      target: new THREE.Vector3(0, 0.134, 0.199),
    },
    {
      position: new THREE.Vector3(0.007, 4.256, -0.052),
      target: new THREE.Vector3(0, 0, 0),
    },
    {
      position: new THREE.Vector3(0.007, 4.256, -0.052),
      target: new THREE.Vector3(0, 0, 0),
    },
    {
      position: new THREE.Vector3(3.098, 2.648, -0.054),
      target: new THREE.Vector3(-0.028, 0.096, 0.210),
    },
    {
      position: new THREE.Vector3(3.098, 2.648, -0.054),
      target: new THREE.Vector3(-0.028, 0.096, 0.210),
    },
    {
      position: new THREE.Vector3(2.753, 1.256, 3.303),
      target: new THREE.Vector3(-0.059, 0.010, 0.044),
    },
    {
      position: new THREE.Vector3(3.098, 2.648, -0.054),
      target: new THREE.Vector3(-0.028, 0.096, 0.210),
    }
  ]

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight
      setScroll(window.scrollY / maxScroll) // progress 0 → 1
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame(() => {
    const sectionCount = sections.length - 1
    const scaled = scroll * sectionCount
    const currentIndex = Math.floor(scaled)
    const nextIndex = Math.min(currentIndex + 1, sectionCount)
    const t = scaled - currentIndex // 0 → 1 progress

    // 🔹 shu yerda smoothing qo‘shamiz
    const smoothT = t * t * (3 - 2 * t) // easeInOut formula

    const current = sections[currentIndex]
    const next = sections[nextIndex]

    if (current && next) {
      camera.position.lerpVectors(current.position, next.position, smoothT)
      cameraTarget.lerpVectors(current.target, next.target, smoothT)
      camera.lookAt(cameraTarget)
    }
  })

  return null
}
