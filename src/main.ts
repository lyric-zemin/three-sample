import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
)
camera.position.z = 5

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const geometry = new THREE.TorusKnotGeometry(1.8, 0.4, 200, 20)
const texture = new THREE.TextureLoader().load('/arrow.png')
texture.wrapS = THREE.RepeatWrapping
texture.wrapT = THREE.RepeatWrapping
texture.repeat.set(40, 2)
texture.offset.y = 1

const material = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  map: texture,
  transparent: true,
  opacity: 0.8,
  // wireframe: true,
})
const torus = new THREE.Mesh(geometry, material)
scene.add(torus)

const control = new OrbitControls(camera, renderer.domElement)

function animate() {
  requestAnimationFrame(animate)
  texture.offset.x -= 0.005
  control.update()
  renderer.render(scene, camera)
}

animate()
