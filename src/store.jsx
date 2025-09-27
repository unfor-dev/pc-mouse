import { proxy } from 'valtio'

const state = proxy({
  colors: [
    '#0A0A0A', // Nero Noctis (Gloss Black)
    '#FFD700', // Giallo Orion (Gold Yellow)
    '#ffffff', // Bianco Isis (Pure White)
    '#85C1E9', // Blu Caelum (Light Sky Blue)
  ],
  selectedColor: '#0A0A0A',
  isMobile: window.innerWidth < 768
})

export { state }



// import { useEffect } from 'react'
// import { useThree } from '@react-three/fiber'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import * as THREE from 'three'

// gsap.registerPlugin(ScrollTrigger)

// export default function CameraAnimation() {
//   const { camera } = useThree()
//   const cameraTarget = new THREE.Vector3(0, 0, 0) // markaz target

//   useEffect(() => {
//     // timeline yaratamiz
//     const tl = gsap.timeline()

//     // Section 2
//     tl.fromTo(
//       camera.position,
//       { x: -0.268, y: 0.515, z: 3.873 }, // boshlanish (oldingi joyingiz)
//       {
//         x: 3.885,  // OrbitControls dan olingan qiymat
//         y: 2.022,
//         z: 1.784,
//         ease: 'power2.inOut',
//         scrollTrigger: {
//           trigger: '.section-2',
//           start: 'top bottom',
//           end: 'bottom bottom',
//           scrub: 0.5,
//         },
//         onUpdate: () => camera.lookAt(cameraTarget),
//       }
//     )

//     tl.fromTo(
//       cameraTarget,
//       { x: 0, y: 0, z: 0 }, // oldingi target
//       {
//         x: 1.184, // OrbitControls target
//         y: 0.421,
//         z: -0.228,
//         ease: 'power1.inOut',
//       },
//       '<'
//     )


//     // Section 3
//     tl.fromTo(
//       camera.position,
//       { x: -3.049, y: 0.765, z: 2.357 }, //-3.5226215235763894 0.4038738726175784 3.841002889647521
//  //Scene.jsx:33 camera target: -0.36152787711761963 -0.002536740010771214 0.3473701271730612
//       {
//         x: -3.522, 
//         y: 0.403,
//         z: 3.841,
//         ease: 'power2.inOut',
//         immediateRender: false,
//         scrollTrigger: {
//           trigger: '.section-3',
//           start: 'top bottom',
//           end: 'bottom bottom',
//           scrub: 0.5,
//         },
//         onUpdate: () => camera.lookAt(cameraTarget),
//       }
//     )

//     tl.fromTo(
//       cameraTarget,
//       { x: 1.184,
//         y: 0.421,
//         z: -0.228, },
//       { x: -0.361, y: -0.002, z: 0.347, ease: 'power2.inOut', immediateRender: false },
//       '<'
//     )

//     // Shu kabi davom ettirasiz (section-4, section-5…)
//   }, [camera])

//   return null
// }
