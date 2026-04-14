import { MathUtils } from 'three/webgpu'

export function boxVertices() {

  const vertices = []
  const spread = 4

  for (let i = 0; i < 10000; i++) {

    const x = MathUtils.randFloatSpread(spread)
    const y = MathUtils.randFloatSpread(spread)
    const z = MathUtils.randFloatSpread(spread)
    vertices.push(x, y, z)
  }
  return vertices
}