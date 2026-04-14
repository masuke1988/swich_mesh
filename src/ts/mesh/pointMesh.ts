import { BufferGeometry, Float32BufferAttribute, MathUtils, PointsMaterial, Points } from 'three/webgpu'

export function pointMesh() {

  const vertices = []
  const spread = 1

  for (let i = 0; i < 10000; i++) {

    const x = MathUtils.randFloatSpread(spread)
    const y = MathUtils.randFloatSpread(spread)
    const z = MathUtils.randFloatSpread(spread)
    vertices.push(x, y, z)
  }

  const geo = new BufferGeometry()
  geo.setAttribute("position", new Float32BufferAttribute(vertices, 3))
  const mat = new PointsMaterial({ color: 0x0055ff, size: 12, sizeAttenuation: false })

  const points = new Points(geo, mat) 

  return points
}