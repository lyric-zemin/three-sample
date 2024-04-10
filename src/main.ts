import './style.css'
import * as THREE from 'three'
import {
  EffectComposer,
  OrbitControls,
  OutlinePass,
  RenderPass,
} from 'three/examples/jsm/Addons.js'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)
camera.position.set(2, 2, 2)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

const control = new OrbitControls(camera, renderer.domElement)

// 后处理
const composer = new EffectComposer(renderer)

const renderPass = new RenderPass(scene, camera)
composer.addPass(renderPass)

const outlinePass = new OutlinePass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  scene,
  camera,
  // 设置边缘高亮对象
  [cube],
)
outlinePass.edgeStrength = 5
outlinePass.edgeGlow = 1
outlinePass.edgeThickness = 4
outlinePass.pulsePeriod = 2
composer.addPass(outlinePass)

animate()

function animate() {
  requestAnimationFrame(animate)
  control.update()
  composer.render()
}
