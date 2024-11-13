import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import mainVert from './glsl/main.vert'
import mainFrag from './glsl/main.frag'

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

const geometry = new THREE.BoxGeometry(1, 1, 1, 50, 50)
const material = new THREE.RawShaderMaterial({
  vertexShader: mainVert,
  fragmentShader: mainFrag,
  side: THREE.DoubleSide,
  transparent: true
});

const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

camera.position.z = 5

const control = new OrbitControls(camera, renderer.domElement)

function animate(time: number) {
  requestAnimationFrame(animate)

  cube.rotation.x = time / 1000
  cube.rotation.y = time / 1000

  control.update()
  renderer.render(scene, camera)
}

requestAnimationFrame(animate)
