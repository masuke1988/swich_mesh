import { lerp } from './utils/utils'
import { BufferGeometry, Float32BufferAttribute, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Points, PointsMaterial, Vector3 } from 'three/webgpu'
import { gl } from './core/WebGL'
// import { boxMesh } from './mesh/boxMesh'
// import { torusMesh } from './mesh/torusMesh'
import { boxVertices } from './mesh/boxVertices'
import { sphereVertices } from './mesh/sphereVertices'
import { OrbitControls as OC } from 'three/examples/jsm/controls/OrbitControls.js'

import gsap from 'gsap'

export class App {
  controls: OC
  mesh: Mesh | Points | null
  // mesh: InstancedMesh | null
  switchDuration: number = 1.5
  isSphere: boolean = true
  tween: gsap.core.Tween | null = null
  particleSize: number = 1
  currentPositions: Float32Array | null = null
  targetPositions: Float32Array | null = null
  
  constructor() {
    this.controls = new OC(gl.camera, gl.renderer.domElement)
    this.mesh = null
    this._init()

    window.addEventListener('click', () => this._switch())
  }

  async _init() {
    await gl.ready
    this._mesh()
    this._animate()
  }

  private _mesh() {
    const vertices = this.isSphere ? sphereVertices() : boxVertices()
    // const particleCounts = vertices.length / 3
    // console.log(`頂点数: ${particleCounts}`)


    // const planeGeo = new PlaneGeometry(0.01, 0.01)

    // const planeMat = new MeshBasicMaterial({ color: 0xff5500 })

    // const instancedMesh = new InstancedMesh(planeGeo, planeMat, particleCounts)

    // const dummy = new Matrix4()

    // for (let i = 0; i < particleCounts; i++) {
    //   const x = vertices[i * 3]
    //   const y = vertices[i * 3 + 1]
    //   const z = vertices[i * 3 + 2]

    //   dummy.setPosition(x, y, z)
    //   dummy.scale(new Vector3(this.particleSize, this.particleSize, 1))
      
    //   instancedMesh.setMatrixAt(i, dummy)
    // }

    // instancedMesh.instanceMatrix.needsUpdate = true
    
    // this.mesh = instancedMesh
    // gl.scene.add(this.mesh)

    const geo = new BufferGeometry()
    geo.setAttribute("position", new Float32BufferAttribute(vertices, 3))
    const mat = new PointsMaterial({ color: 0x0055ff, size: 12, sizeAttenuation: false })
  
    const points = new Points(geo, mat) 
    this.mesh = points

    gl.scene.add(this.mesh)
  }

  _update() {
    
  }

  _switch() {
    // if (!this.mesh || !this.currentPositions) return
    if (!this.mesh) return

    const position = this.mesh.geometry.getAttribute("position")
    const currentVertices = position.array as Float32Array
    const targetVertices = this.isSphere ? boxVertices() : sphereVertices()
    // const targetVertices = this.isSphere ? boxVertices() : sphereVertices()

    // // 頂点数が異なる場合はスイッチしない
    // if(this.currentPositions.length !== targetVertices.length) return

    // // tweenが存在する場合はkillする
    // if (this.tween) this.tween.kill()
    
    // // 進捗状況を管理するオブジェクト
    const progress = { value: 0 }
    // this.targetPositions = new Float32Array(targetVertices)

    // // tweenを作成
    this.tween = gsap.to(progress, {
      value: 1,
      duration: this.switchDuration,
      ease: "power2.inOut",
      onUpdate: () => { 
        // 現在の頂点と目標の頂点を補間して新しい頂点を計算
        const nextVertices = currentVertices!.map((value, i) => { 
          return lerp(value, targetVertices![i], progress.value)
        })
        // const nextVertices = this.currentPositions!.map((value, i) => { 
        //   return lerp(value, this.targetPositions![i], progress.value)
        // })

        // const particleCounts = nextVertices.length / 3
        // const dummy = new Matrix4()
        // for (let i = 0; i < particleCounts; i++) {
        //   const x = nextVertices[i * 3]
        //   const y = nextVertices[i * 3 + 1]
        //   const z = nextVertices[i * 3 + 2]

        //   dummy.setPosition(x, y, z)
        //   dummy.scale(new Vector3(this.particleSize, this.particleSize, 1))
        //   this.mesh?.setMatrixAt(i, dummy)
        // }
        
        // this.mesh!.instanceMatrix.needsUpdate = true


        // ジオメトリの頂点を更新
        this.mesh?.geometry.setAttribute("position", new Float32BufferAttribute(nextVertices, 3))
      },
      onComplete: () => { 
        this.tween = null
        // this.currentPositions = this.targetPositions
        // this.targetPositions = null
      }
    })

    this.isSphere = !this.isSphere
   }

  _animate() { 
    requestAnimationFrame(() => this._animate())
    this._update()
    this.mesh?.rotateY(0.003)
    gl.renderer.render(gl.scene, gl.camera) 
  }

  _resize() {
    const { width, height, aspect } = gl.size;

    gl.camera.aspect = aspect;
    gl.camera.updateProjectionMatrix();
    gl.renderer.setSize(width, height);
  }
  
}

export const app = new App()

window.addEventListener('resize', () => app._resize())
