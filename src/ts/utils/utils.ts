import gsap from "gsap"
import { Group, MathUtils, Mesh } from "three"

/**
 * document.querySelectorを短縮
 * @param selector セレクタ
 * @returns Element
 */
export function qs<T extends HTMLElement>(selector: string) {
  return document.querySelector<T>(selector)
}

/**
 * document.querySelectorAllを短縮
 * @param selector セレクタ
 * @returns NodeList
 */
export function qsAll(selector: string) {
  return document.querySelectorAll(selector)
}


/**
 * メッシュを回転させる
 * @param mesh 
 * @param deg 
 */
export function rotateMesh(mesh: Group | Mesh, zdeg: number) {

  const tl = gsap.timeline()

  tl.to(mesh.rotation, {
    duration: 1,
    z: MathUtils.degToRad(zdeg),
    ease: "power2.inOut"
  })
}

/**
 * ランダムな数値を生成する
 * @param min 最小値
 * @param max 最大値
 * @returns ランダムな数値
 */
export function random(min: number, max: number) {
  return Math.random() * (max - min) + min
}

/**
 * lerp関数
 * @param start 開始値
 * @param end 終了値
 * @param t 進捗状況（0から1の範囲）
 * @returns 
 */
export function lerp(start: number, end: number, t: number) { 
  return start * (1 - t) + end * t
}