import { useLoader } from '@react-three/fiber'
import { EffectComposer, Bloom, N8AO, ToneMapping, LUT } from '@react-three/postprocessing'
import { LUTCubeLoader } from 'postprocessing'

export function Effects() {
  const texture = useLoader(LUTCubeLoader, '/F-6800-STD.cube')
  return (
    (
      <EffectComposer>
        <Bloom luminanceThres hold={0.1} mipmapBlur luminanceSmoothing={1} intensity={0.7} />
        <LUT lut={texture} />
      </EffectComposer>
    )
  )
}
export default Effects