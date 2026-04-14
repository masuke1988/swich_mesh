# swich_mesh

Three.js (WebGPU) + Vite + TypeScript で構築した、パーティクル形状を切り替えるインタラクティブデモです。

## 概要

画面をクリックすると、**球体**と**ボックス**の2つのパーティクル配置を GSAP でスムーズに補間し切り替えます。
粒の描画には `InstancedMesh` + `PlaneGeometry` を使用し、WebGPU レンダラーで高速描画します。

## 主な技術

| 技術 | 用途 |
|---|---|
| Three.js r183 (WebGPU) | 3D描画・パーティクル |
| InstancedMesh | 粒の一括描画 |
| GSAP | 形状切替アニメーション |
| Vite | バンドル・開発サーバー |
| TypeScript | 型安全な実装 |
| Handlebars | HTMLテンプレート |
| Sass | スタイルシート |

## パーティクル仕様

- **球体**: 半径 2、経度×緯度 100×100 分割（10,000 頂点）
- **ボックス**: 4×4×4 の空間にランダム散布（10,000 頂点）
- **切替時間**: 1.5 秒（ease: power2.inOut）

## セットアップ

```bash
pnpm install
pnpm dev
```

## ビルド

```bash
pnpm build
```

## 操作方法

| 操作 | 内容 |
|---|---|
| クリック | 球体 ↔ ボックスを切り替える |
| ドラッグ | カメラを回転（OrbitControls） |
| スクロール | ズームイン・アウト |
