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

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)

document.body.appendChild(renderer.domElement)

const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })

const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

camera.position.z = 5

const control = new OrbitControls(camera, renderer.domElement)

function animate() {
  requestAnimationFrame(animate)

  cube.rotation.x += 0.01
  cube.rotation.y += 0.01

  control.update()

  renderer.setScissorTest(true)

  scene.background = new THREE.Color(0x000000)
  cube.material.color.setHex(0xffffff)
  renderer.setScissor(0, 0, window.innerWidth / 2, window.innerHeight)
  renderer.render(scene, camera)

  scene.background = new THREE.Color(0xffffff)
  cube.material.color.setHex(0x000000)
  renderer.setScissor(window.innerWidth / 2, 0, window.innerWidth / 2, window.innerHeight)
  renderer.render(scene, camera)
}

animate()
