import './style.css'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import gsap from 'gsap'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)

// const axesHelper = new THREE.AxesHelper(5)
// scene.add(axesHelper)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const loader = new GLTFLoader()
loader.load('/car.glb', function (gltf) {
  const car = gltf.scene
  car.position.set(0, 0, -0.5)
  scene.add(car)
})

const geometry = new THREE.SphereGeometry(0.05, 32, 16)
const material = new THREE.MeshBasicMaterial({ color: 0xffffff })
const sphere = new THREE.Mesh(geometry, material)
scene.add(sphere)

const light = new THREE.PointLight(0xffffff, 1, 100)
sphere.add(light)

const ambientLight = new THREE.AmbientLight(0x404040, 10) // 柔和的白光
scene.add(ambientLight)

gsap.fromTo(
  sphere.position,
  { y: 0.1 },
  { y: 0.8, duration: 1.5, repeat: -1, yoyo: true, ease: 'bounce.in' },
)

// 多视角展示
const views = [
  {
    name: '前',
    position: [0, 0, 1],
  },
  {
    name: '上',
    position: [1, 1, 0],
  },
  {
    name: '右',
    position: [1, 0, 0],
  },
  {
    name: '后',
    position: [0, 0, -1],
  },
  {
    name: '左',
    position: [-1, 0, 0],
  },
  {
    name: '下',
    position: [-1, -1, 0],
  },
]

let viewIdx = 0
let animating = false

camera.position.set(0, 0, 1)

window.addEventListener('wheel', evt => {
  if (animating) return

  animating = true

  const { deltaY } = evt

  //  向下滚动
  if (deltaY > 0) {
    if (++viewIdx > views.length - 1) viewIdx = 0
  }
  // 向上滚动
  else {
    if (--viewIdx < 0) viewIdx = views.length - 1
  }

  const {
    name,
    position: [x, y, z],
  } = views[viewIdx]

  console.log(
    '%c [ name ]-100',
    'font-size:13px; background:#1dbd7d; color:#61ffc1;',
    name,
  )

  gsap.to(camera.position, {
    x,
    y,
    z,
    onComplete() {
      animating = false
    },
  })
})

animate()

function animate() {
  requestAnimationFrame(animate)

  camera.lookAt(scene.position)
  // camera.updateMatrixWorld()

  renderer.render(scene, camera)
}
