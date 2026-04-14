import { MathUtils } from 'three/webgpu'

export function sphereVertices() {

  const vertices: number[] = []
  const radius = 2
  const widthSegments = 100
  const heightSegments = 100

  for (let i = 0; i < widthSegments; i++) {
    const theta = MathUtils.degToRad((360 / widthSegments) * i)
    
    for (let j = 0; j < heightSegments; j++) { 
      const phi = MathUtils.degToRad((180 / heightSegments) * j - 90)

      const x = radius * Math.cos(theta) * Math.cos(phi)
      const y = radius * Math.sin(phi)
      const z = radius * Math.sin(theta) * Math.cos(phi)

      vertices.push(x, y, z)
    }
  }

  return vertices
}