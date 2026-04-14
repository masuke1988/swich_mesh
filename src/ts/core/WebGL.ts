import { PerspectiveCamera, Scene, AmbientLight, Vector3, Color } from 'three'
import { WebGPURenderer } from 'three/webgpu'

class WebGL {
  camera: PerspectiveCamera
  scene: Scene
  renderer: WebGPURenderer
  ready: Promise<void>

  constructor() {
    const { width, height, aspect } = this.size

    // シーン
    this.scene = new Scene()
    this.scene.background = new Color(0xf2f2f2)

    // カメラ
    this.camera = new PerspectiveCamera(75, aspect, 0.01, 1000)
    this.camera.position.set(0, 0, 10)
    this.camera.lookAt(new Vector3(0, 0, 0))
    this.camera.updateProjectionMatrix()
    this.scene.add(this.camera)
    
    // レンダラー
    this.renderer = new WebGPURenderer({ antialias: true, alpha: true })
    this.renderer.setSize(width, height)
    this.renderer.setPixelRatio(window.devicePixelRatio)
    
    document.body.appendChild(this.renderer.domElement)
    this._light()

    this.ready = this.init()
  }

  async init() {
    await this._renderer()
  }

  /**
   * ライトの設定
   */
  private _light() {
    const amlight = new AmbientLight(0xffffff, 2.0);
    amlight.position.set(0, 0, 10)
    this.scene.add(amlight)
  }

  /**
   * レンダラーの設定
   */
  private async _renderer() {
    await this.renderer.init()
    this.renderer.render(this.scene, this.camera)
  }

  /**
   * サイズのゲッター
   */
  get size() { 
    const { innerWidth: width, innerHeight: height } = window
    return { width, height, aspect: width / height }
  }
}

export const gl = new WebGL()
