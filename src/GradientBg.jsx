import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export default function GradientBackground() {
  const colorRef = useRef(new THREE.Color('black'))

  // State refs
  const stepRef = useRef(0)
  const progressRef = useRef(0)

  // Ranglar ketma-ketligi
  const colors = ['#222222', '#444444', '#222222', '#222222',  'green', '#0e0e0e']
  const speed = 0.004 // tezlik (kichik bo'lsa sekinroq)

  useFrame((state) => {
    const step = stepRef.current
    const progress = progressRef.current

    const next = (step + 1) % colors.length
    const currentColor = new THREE.Color(colors[step])
    const nextColor = new THREE.Color(colors[next])

    // Ranglarni aralashtirish
    colorRef.current.copy(currentColor).lerp(nextColor, progress)

    // Scene backgroundni yangilash
    state.scene.background = colorRef.current

    // Progressni yangilash
    progressRef.current += speed
    if (progressRef.current >= 1) {
      progressRef.current = 0
      stepRef.current = next
    }
  })

  return null
}
