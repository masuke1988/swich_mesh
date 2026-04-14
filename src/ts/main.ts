import { lerp } from './utils/utils'
import { BufferGeometry, Float32BufferAttribute, Mesh, Points, PointsMaterial } from 'three/webgpu'
import { gl } from './core/WebGL'
import { boxVertices } from './mesh/boxVertices'
import { sphereVertices } from './mesh/sphereVertices'
import { OrbitControls as OC } from 'three/examples/jsm/controls/OrbitControls.js'

import gsap from 'gsap'

export class App {
  controls: OC
  mesh: Mesh | Points | null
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
    if (!this.mesh) return

    const position = this.mesh.geometry.getAttribute("position")
    const currentVertices = position.array as Float32Array
    const targetVertices = this.isSphere ? boxVertices() : sphereVertices()

    // 頂点数が異なる場合はスイッチしない
    if(currentVertices.length !== targetVertices.length) return

    // tweenが存在する場合はkillする
    if (this.tween) this.tween.kill()
    
    // 進捗状況を管理するオブジェクト
    const progress = { value: 0 }

    // tweenを作成
    this.tween = gsap.to(progress, {
      value: 1,
      duration: this.switchDuration,
      ease: "power2.inOut",
      onUpdate: () => { 
        // 現在の頂点と目標の頂点を補間して新しい頂点を計算
        const nextVertices = currentVertices!.map((value, i) => { 
          return lerp(value, targetVertices![i], progress.value)
        })

        // ジオメトリの頂点を更新
        this.mesh?.geometry.setAttribute("position", new Float32BufferAttribute(nextVertices, 3))
      },
      onComplete: () => { 
        this.tween = null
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
