import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import gsap from 'gsap'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)
camera.position.set(1, 0.5, 1)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)
control.autoRotate = true
control.enableDamping = true
control.maxPolarAngle = Math.PI / 2
control.minDistance = 1

const loader = new GLTFLoader()
loader.load('/car.glb', function (gltf) {
  const car = gltf.scene
  car.position.set(0, 0, -0.5)
  scene.add(car)
})

const geometry = new THREE.SphereGeometry(0.05, 32, 16)
const material = new THREE.MeshBasicMaterial({ color: 0xffffff })
const sphere = new THREE.Mesh(geometry, material)
// sphere.position.set(0, 0.5, 0)
scene.add(sphere)

const light = new THREE.PointLight(0xffffff, 1, 100)
sphere.add(light)

gsap.fromTo(
  sphere.position,
  { y: 0.1 },
  { y: 0.8, duration: 1.5, repeat: -1, yoyo: true, ease: 'bounce.in' },
)

animate()

function animate() {
  requestAnimationFrame(animate)

  control.update()
  renderer.render(scene, camera)
}
